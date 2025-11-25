import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Product } from '@/types/product';
import { ProductCard } from './ProductCard';
// import { products } from '@/lib/products';

interface MessageContentProps {
  content: string;
  onAddToCart: (product: Product) => void;
  products: Product[];
}

export function MessageContent({
  content,
  onAddToCart,
  products,
}: MessageContentProps) {
  // Custom component overrides for ReactMarkdown
  const markdownComponents = {
    p: ({ children }: any) => (
      <p className="mb-3 text-sm leading-relaxed">{children}</p>
    ),
    ul: ({ children }: any) => (
      <ul className="mb-4 ml-4 list-disc space-y-1">{children}</ul>
    ),
    ol: ({ children }: any) => (
      <ol className="mb-4 ml-4 list-decimal space-y-1">{children}</ol>
    ),
    li: ({ children }: any) => <li className="text-sm">{children}</li>,
    strong: ({ children }: any) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
    h1: ({ children }: any) => (
      <h1 className="text-xl font-bold mb-3 mt-4">{children}</h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-lg font-semibold mb-2 mt-3">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-base font-medium mb-2 mt-2">{children}</h3>
    ),
    code: ({ children }: any) => (
      <code className="bg-muted px-1 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    pre: ({ children }: any) => (
      <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto mb-4">
        {children}
      </pre>
    ),
  };

  // Parse the content for product references
  const parseContent = (text: string) => {
    const elements: React.ReactNode[] = [];
    const lines = text.split('\n');
    let currentText = '';
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Check for product card markers
      if (line.trim().startsWith('PRODUCT_CARD:')) {
        // Add any accumulated text as markdown
        if (currentText.trim()) {
          elements.push(
            <div key={`text-${elements.length}`} className="mb-4">
              <ReactMarkdown components={markdownComponents}>
                {currentText.trim()}
              </ReactMarkdown>
            </div>
          );
          currentText = '';
        }

        // Extract product ID and find the product
        const productId = line.replace('PRODUCT_CARD:', '').trim();
        const product = products.find((p) => p.id === productId);

        if (product) {
          elements.push(
            <div key={`product-${elements.length}`} className="mb-4">
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          );
        }
      } else if (line.trim().startsWith('PRODUCTS_GRID:')) {
        // Add any accumulated text as markdown
        if (currentText.trim()) {
          elements.push(
            <div key={`text-${elements.length}`} className="mb-4">
              <ReactMarkdown components={markdownComponents}>
                {currentText.trim()}
              </ReactMarkdown>
            </div>
          );
          currentText = '';
        }

        // Extract product IDs and create a grid
        const productIds = line.replace('PRODUCTS_GRID:', '').trim().split(',');
        const gridProducts = productIds
          .map((id) => products.find((p) => p.id === id.trim()))
          .filter(Boolean) as Product[];

        if (gridProducts.length > 0) {
          elements.push(
            <div
              key={`grid-${elements.length}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4"
            >
              {gridProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          );
        }
      } else {
        // Regular text line
        currentText += (currentText ? '\n' : '') + line;
      }

      i++;
    }

    // Add any remaining text as markdown
    if (currentText.trim()) {
      elements.push(
        <div key={`text-${elements.length}`}>
          <ReactMarkdown components={markdownComponents}>
            {currentText.trim()}
          </ReactMarkdown>
        </div>
      );
    }

    return elements.length > 0
      ? elements
      : [
          <div key="default">
            <ReactMarkdown components={markdownComponents}>
              {content}
            </ReactMarkdown>
          </div>,
        ];
  };

  return <div className="space-y-2">{parseContent(content)}</div>;
}
