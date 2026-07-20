"use client";

import { useState, useEffect } from "react";
import { categories, sampleProducts, Product } from "@/data/mock";
import { getDemandAnalytics, ProductDemandEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"inventory" | "analytics" | "form">("inventory");
  const [analytics, setAnalytics] = useState<ProductDemandEvent[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // Real state for editing 
  const [localProducts, setLocalProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Authentication Check
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "dns2024") {
      setIsAuthenticated(true);
      fetchProducts();
    } else {
      alert("Incorrect password");
    }
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setLocalProducts(data);
  };

  useEffect(() => {
    if (activeTab === "analytics") {
      setAnalytics(getDemandAnalytics()); // In phase 3 we will fetch this from DB
    }
  }, [activeTab]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleEdit = (product: any) => {
    setEditingProduct(product);
    const imgUrl = product.image_url || product.imageUrl;
    setImagePreview(imgUrl && imgUrl !== "/placeholder-product.jpg" ? imgUrl : null);
    setActiveTab("form");
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setImagePreview(null);
    setActiveTab("form");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    
    const productData = {
      id: (form.elements.namedItem("productId") as HTMLInputElement).value,
      name: (form.elements.namedItem("productName") as HTMLInputElement).value,
      brand: (form.elements.namedItem("brand") as HTMLInputElement).value,
      category: (form.elements.namedItem("category") as HTMLSelectElement).value,
      unit: (form.elements.namedItem("unit") as HTMLInputElement).value,
      stock: parseInt((form.elements.namedItem("stock") as HTMLInputElement).value),
      hsn: (form.elements.namedItem("hsn") as HTMLInputElement).value,
      gst: parseInt((form.elements.namedItem("gst") as HTMLSelectElement).value),
      description: (form.elements.namedItem("description") as HTMLTextAreaElement).value,
      tags: [(form.elements.namedItem("category") as HTMLSelectElement).value, (form.elements.namedItem("brand") as HTMLInputElement).value.toLowerCase()],
      image_url: "/placeholder-product.jpg",
      active: true,
    };

    // Upload Image if present
    const fileInput = form.elements.namedItem("file-upload") as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (file) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${productData.id}-${Date.now()}.${fileExt}`;
      
      setToastMessage(`Uploading image (${(file.size / 1024).toFixed(0)} KB)...`);

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: true,
        });
      
      if (uploadError) {
        console.error('Image upload error:', uploadError);
        setToastMessage(`⚠️ Upload failed: ${uploadError.message}`);
        // Still continue to save product without new image
        if (editingProduct) {
          const existingImg = (editingProduct as any).image_url || editingProduct.imageUrl;
          if (existingImg) productData.image_url = existingImg;
        }
      } else {
        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(fileName);
        productData.image_url = publicUrl;
        setToastMessage(`✅ Image uploaded! URL: ${publicUrl.substring(0, 60)}...`);
      }
    } else if (editingProduct) {
      // Retain existing image if not uploading a new one
      const existingImg = (editingProduct as any).image_url || editingProduct.imageUrl;
      if (existingImg) productData.image_url = existingImg;
    }

    // Use update for existing products (preserves created_at & position), insert for new
    let error;
    if (editingProduct) {
      const { id, ...updateData } = productData;
      const result = await supabase.from('products').update(updateData).eq('id', productData.id);
      error = result.error;
    } else {
      const result = await supabase.from('products').insert(productData);
      error = result.error;
    }

    setIsSubmitting(false);

    if (error) {
      setToastMessage("Error saving product: " + error.message);
    } else {
      setToastMessage(editingProduct ? "Product updated live!" : "Product saved live!");
      fetchProducts(); // Refresh list
      if (!editingProduct) {
        form.reset();
        setImagePreview(null);
      }
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-border w-full max-w-md">
          <h1 className="text-2xl font-bold text-primary text-center mb-2">Admin Login</h1>
          <p className="text-text-muted text-center mb-6 text-sm">Please enter the admin password to access the portal.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Admin Password"
              className="w-full px-4 py-3 rounded-xl border border-border bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
            />
            <button type="submit" className="w-full bg-primary hover:bg-primary-light text-white font-bold py-3 px-4 rounded-xl transition-colors">
              Access Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      
      {/* Admin Header */}
      <div className="bg-primary text-white py-6">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h1 className="text-xl font-bold">DNS Admin Portal</h1>
          </div>
          <span className="text-sm font-medium bg-green-500 text-white px-3 py-1 rounded-full border border-white/20">Phase 2 (Live)</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Toast Notification */}
        {toastMessage && (
          <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 flex items-center gap-3 animate-slide-in-left shadow-sm">
            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <p className="font-semibold text-sm">{toastMessage}</p>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-border pb-2 overflow-x-auto">
          <button 
            onClick={() => setActiveTab("inventory")}
            className={`px-4 py-2 font-bold text-sm transition-colors rounded-t-lg whitespace-nowrap ${activeTab === "inventory" ? "text-accent border-b-2 border-accent" : "text-text-muted hover:text-primary"}`}
          >
            Manage Inventory
          </button>
          <button 
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 font-bold text-sm transition-colors rounded-t-lg whitespace-nowrap ${activeTab === "analytics" ? "text-accent border-b-2 border-accent" : "text-text-muted hover:text-primary"}`}
          >
            Demand Analytics
          </button>
          <button 
            onClick={handleAddNew}
            className={`px-4 py-2 font-bold text-sm transition-colors rounded-t-lg whitespace-nowrap ${activeTab === "form" ? "text-accent border-b-2 border-accent" : "text-text-muted hover:text-primary"}`}
          >
            {editingProduct ? "Edit Product" : "Add Product"}
          </button>
        </div>

        {/* INVENTORY TAB */}
        {activeTab === "inventory" && (
          <div className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col max-h-[600px]">
            <div className="p-6 border-b border-border bg-background flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-lg font-bold text-primary">Live Inventory ({localProducts.length})</h2>
                <p className="text-sm text-text-muted mt-1">Manage your catalog, edit details, and upload photos.</p>
              </div>
              <button onClick={handleAddNew} className="bg-primary text-white hover:bg-primary-light text-sm font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                Add New
              </button>
            </div>
            
            <div className="overflow-y-auto flex-1 p-0">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-surface z-10 shadow-sm">
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-text-light font-bold">
                    <th className="p-4 w-16">Photo</th>
                    <th className="p-4">Product Info</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {localProducts.map((product: any) => (
                    <tr key={product.id} className="hover:bg-surface/50 transition-colors">
                      <td className="p-4">
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-border bg-background">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={product.image_url || product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-primary">{product.name}</div>
                        <div className="text-xs font-semibold text-text-light mt-0.5">{product.id} • {product.brand} • {product.unit}</div>
                      </td>
                      <td className="p-4">
                        <span className="bg-background border border-border text-text-muted px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                          {product.stock > 0 ? product.stock : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => handleEdit(product)}
                          className="text-accent hover:text-accent-hover font-bold text-sm px-3 py-1.5 rounded-lg hover:bg-accent/10 transition-colors inline-flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                  {localProducts.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-text-muted">Loading products from database...</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === "analytics" && (
          <div className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border bg-background flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-primary">Pre-Purchase Demand Signals</h2>
                <p className="text-sm text-text-muted mt-1">Products ranked by "Ask Price" clicks to help you order inventory.</p>
              </div>
              <button onClick={() => setAnalytics(getDemandAnalytics())} className="text-accent hover:text-accent-hover text-sm font-bold flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                Refresh
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-border text-xs uppercase tracking-wider text-text-light font-bold">
                    <th className="p-4">Rank</th>
                    <th className="p-4">Product Name</th>
                    <th className="p-4">Total Inquiries (Clicks)</th>
                    <th className="p-4">Last Requested</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {analytics.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-text-muted font-medium">
                        No demand data yet. Clicks on "Ask Price" will appear here.
                      </td>
                    </tr>
                  ) : (
                    analytics.map((event, index) => (
                      <tr key={event.productId} className="hover:bg-surface/50 transition-colors">
                        <td className="p-4 font-bold text-primary">#{index + 1}</td>
                        <td className="p-4 font-semibold text-primary">{event.productName}</td>
                        <td className="p-4">
                          <span className="bg-accent/10 text-accent px-2.5 py-1 rounded-md font-bold">
                            {event.clicks}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-text-muted">
                          {new Date(event.lastClicked).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ADD/EDIT FORM TAB */}
        {activeTab === "form" && (
          <div className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-border bg-background flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-primary">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                <p className="text-sm text-text-muted mt-1">
                  {editingProduct 
                    ? `Updating details for ${editingProduct.name}`
                    : "Enter product details. This will sync directly with the live catalog later."}
                </p>
              </div>
              {editingProduct && (
                <button onClick={handleAddNew} className="text-sm font-bold text-text-muted hover:text-primary">
                  Cancel Edit
                </button>
              )}
            </div>

            <form key={editingProduct?.id || 'new'} onSubmit={handleSubmit} className="p-6 space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Product ID */}
                <div className="space-y-1.5">
                  <label htmlFor="productId" className="block text-sm font-bold text-primary">Product ID <span className="text-red-500">*</span></label>
                  <input 
                    name="productId"
                    type="text" 
                    id="productId" 
                    required
                    defaultValue={editingProduct?.id || ""}
                    disabled={!!editingProduct}
                    placeholder="e.g. DNS-105"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors disabled:opacity-50 disabled:bg-gray-100"
                  />
                </div>

                {/* Product Name */}
                <div className="space-y-1.5">
                  <label htmlFor="productName" className="block text-sm font-bold text-primary">Product Name <span className="text-red-500">*</span></label>
                  <input 
                    name="productName"
                    type="text" 
                    id="productName" 
                    required
                    defaultValue={editingProduct?.name || ""}
                    placeholder="e.g. Lac Dana Double Wash"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* Brand */}
                <div className="space-y-1.5">
                  <label htmlFor="brand" className="block text-sm font-bold text-primary">Brand <span className="text-red-500">*</span></label>
                  <input 
                    name="brand"
                    type="text" 
                    id="brand" 
                    required
                    defaultValue={editingProduct?.brand || ""}
                    placeholder="e.g. DNS"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-sm font-bold text-primary">Category <span className="text-red-500">*</span></label>
                  <select 
                    name="category"
                    id="category" 
                    required
                    defaultValue={editingProduct?.category || ""}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a Category...</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>

                {/* Unit */}
                <div className="space-y-1.5">
                  <label htmlFor="unit" className="block text-sm font-bold text-primary">Unit / Packaging <span className="text-red-500">*</span></label>
                  <input 
                    name="unit"
                    type="text" 
                    id="unit" 
                    required
                    defaultValue={editingProduct?.unit || ""}
                    placeholder="e.g. 25 Kg Bag"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* Stock */}
                <div className="space-y-1.5">
                  <label htmlFor="stock" className="block text-sm font-bold text-primary">Stock Quantity <span className="text-red-500">*</span></label>
                  <input 
                    name="stock"
                    type="number" 
                    id="stock" 
                    required
                    defaultValue={editingProduct?.stock !== undefined ? editingProduct.stock : ""}
                    placeholder="e.g. 50"
                    min="0"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* HSN */}
                <div className="space-y-1.5">
                  <label htmlFor="hsn" className="block text-sm font-bold text-primary">HSN Code <span className="text-red-500">*</span></label>
                  <input 
                    name="hsn"
                    type="text" 
                    id="hsn" 
                    required
                    defaultValue={editingProduct?.hsn || ""}
                    placeholder="e.g. 13011010"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                {/* GST */}
                <div className="space-y-1.5">
                  <label htmlFor="gst" className="block text-sm font-bold text-primary">GST Rate (%) <span className="text-red-500">*</span></label>
                  <select 
                    name="gst"
                    id="gst" 
                    required
                    defaultValue={editingProduct?.gst?.toString() || ""}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors appearance-none"
                  >
                    <option value="" disabled>Select GST Rate...</option>
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label htmlFor="description" className="block text-sm font-bold text-primary">Description</label>
                <textarea 
                  name="description"
                  id="description" 
                  rows={3}
                  defaultValue={editingProduct?.description || ""}
                  placeholder="Brief description of the product..."
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                ></textarea>
              </div>

              {/* Image Upload */}
              <div className="space-y-1.5">
                <label className="block text-sm font-bold text-primary">Product Photo</label>
                <div className="mt-2 flex justify-center rounded-xl border border-dashed border-border px-6 py-8 hover:bg-surface/50 transition-colors">
                  <div className="text-center">
                    {imagePreview ? (
                      <div className="relative w-32 h-32 mx-auto mb-4 rounded-lg overflow-hidden border border-border">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        <button 
                          type="button"
                          onClick={() => setImagePreview(null)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    ) : (
                      <svg className="mx-auto h-12 w-12 text-text-light mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                    )}
                    <div className="mt-4 flex justify-center text-sm leading-6 text-text-muted">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md font-bold text-accent hover:text-accent-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2"
                      >
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" accept="image/*" className="sr-only" onChange={handleImageChange} />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs leading-5 text-text-light mt-1">PNG, JPG, WEBP up to 5MB</p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-border flex justify-end">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white transition-all ${isSubmitting ? 'bg-primary/70 cursor-not-allowed' : 'bg-primary hover:bg-primary-light active:scale-95 shadow-md'}`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      {editingProduct ? "Save Changes" : "Save Product"}
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  );
}
