import { useRoute } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Box, Award } from "lucide-react";
import { Link } from "wouter";

export default function ProductDetails() {
  const [, params] = useRoute("/products/:id");
  const productId = parseInt(params?.id || "0", 10);
  
  const { data: product, isLoading, error } = useProduct(productId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-20 px-4 flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background py-20 px-4 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-display text-primary mb-4">Product not found</h2>
        <Link href="/products" className="text-gold hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-primary/5 border-b border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center text-primary hover:text-gold transition-colors font-medium text-sm">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white rounded-3xl shadow-xl shadow-black/5 overflow-hidden border border-border flex flex-col lg:flex-row">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/2 relative"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover min-h-[400px] lg:min-h-full"
            />
          </motion.div>

          {/* Details Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center"
          >
            <div className="inline-block px-4 py-1.5 bg-gold/10 text-gold font-semibold text-sm rounded-full mb-4 w-fit">
              {product.categoryName}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display text-primary mb-6">
              {product.name}
            </h1>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 pb-10 border-b border-gray-100">
              {product.description}
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="flex items-center gap-3 text-xl font-display text-primary mb-4">
                  <Award className="w-6 h-6 text-gold" />
                  Export Quality
                </h3>
                <div className="flex items-start gap-3 text-muted-foreground bg-primary/5 p-4 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <p>{product.exportQuality}</p>
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-3 text-xl font-display text-primary mb-4">
                  <Box className="w-6 h-6 text-gold" />
                  Packaging Options
                </h3>
                <div className="flex items-start gap-3 text-muted-foreground bg-primary/5 p-4 rounded-xl">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{product.packagingOptions}</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <Link 
                href="/contact"
                className="w-full block text-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-deep shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300"
              >
                Inquire About Product
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
