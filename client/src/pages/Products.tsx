import { motion } from "framer-motion";
import { Link } from "wouter";
import { useProducts } from "@/hooks/use-products";
import { PackageSearch, ArrowRight } from "lucide-react";

export default function Products() {
  const { data: products, isLoading, error } = useProducts();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="bg-primary py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-white mb-4"
          >
            Our Products
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gold text-lg max-w-2xl mx-auto font-light"
          >
            Discover our premium range of export-quality agricultural products sourced directly from trusted Indian farms.
          </motion.p>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-2xl h-[400px] animate-pulse border border-border overflow-hidden">
                <div className="h-56 bg-gray-200"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-10 bg-gray-200 rounded w-full mt-4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 flex flex-col items-center">
            <PackageSearch className="w-16 h-16 text-destructive/50 mb-4" />
            <h2 className="text-2xl font-display text-primary mb-2">Unable to load products</h2>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        ) : !products?.length ? (
          <div className="text-center py-20 flex flex-col items-center">
            <PackageSearch className="w-16 h-16 text-gray-300 mb-4" />
            <h2 className="text-2xl font-display text-primary mb-2">No products found</h2>
            <p className="text-muted-foreground">Check back later for our new catalogue.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 border border-border group hover:shadow-xl hover:shadow-black/10 transition-all duration-300 flex flex-col"
              >
                <div className="h-60 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-sm">
                    {product.categoryName}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-display text-primary mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 flex-1 mb-6">
                    {product.description}
                  </p>
                  
                  <Link 
                    href={`/products/${product.id}`}
                    className="w-full py-3 px-4 bg-primary/5 text-primary text-center font-medium rounded-xl hover:bg-primary hover:text-gold transition-colors duration-300 flex justify-center items-center gap-2 group/btn"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
