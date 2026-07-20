"use client";

import { useEffect, useState } from "react";
import { Document, Page, Text, View, StyleSheet, Image, Font, PDFDownloadLink } from "@react-pdf/renderer";
import { Product } from "@/data/mock";

// Register fonts if needed, or stick to standard fonts for simplicity
// We'll use standard fonts to avoid network issues

const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#172b4d",
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172b4d",
  },
  subtitle: {
    fontSize: 10,
    color: "#6b778c",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
  card: {
    width: "30%",
    margin: "1.5%",
    borderWidth: 1,
    borderColor: "#e1e4e8",
    padding: 10,
    marginBottom: 15,
  },
  productName: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#172b4d",
  },
  productBrand: {
    fontSize: 9,
    color: "#0052cc",
    marginBottom: 8,
  },
  productDetails: {
    fontSize: 9,
    color: "#42526e",
    marginBottom: 2,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: "center",
    color: "#6b778c",
    fontSize: 10,
    borderTopWidth: 1,
    borderTopColor: "#e1e4e8",
    paddingTop: 10,
  }
});

const CatalogDocument = ({ products }: { products: Product[] }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>DNS Wholesale Catalog</Text>
          <Text style={styles.subtitle}>Generated on {new Date().toLocaleDateString()}</Text>
        </View>
        <View>
          <Text style={styles.subtitle}>Contact: +91 9413247385</Text>
          <Text style={styles.subtitle}>Web: www.dnsstore.in</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {products.map((product) => (
          <View key={product.id} style={styles.card}>
            {/* If we had base64 images we could render them, but external URLs in PDFs can be tricky, 
                so we focus on the data for reliability */}
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productBrand}>{product.brand} | {product.category}</Text>
            <Text style={styles.productDetails}>Unit: {product.unit}</Text>
            <Text style={styles.productDetails}>GST: {product.gst}%</Text>
            {product.hsn && <Text style={styles.productDetails}>HSN: {product.hsn}</Text>}
            <Text style={styles.productDetails}>Status: {product.stock > 0 ? "In Stock" : "Out of Stock"}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.footer} render={({ pageNumber, totalPages }) => (
        `Page ${pageNumber} of ${totalPages} - DNS Wholesale`
      )} fixed />
    </Page>
  </Document>
);

export default function PDFCatalogButton({ products }: { products: Product[] }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold opacity-50 cursor-not-allowed">
        Loading PDF...
      </button>
    );
  }

  return (
    <PDFDownloadLink
      document={<CatalogDocument products={products} />}
      fileName={`DNS_Catalog_${new Date().toISOString().split('T')[0]}.pdf`}
      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm transition-all active:scale-95"
    >
      {({ blob, url, loading, error }) =>
        loading ? (
          "Generating PDF..."
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download PDF Catalog
          </>
        )
      }
    </PDFDownloadLink>
  );
}
