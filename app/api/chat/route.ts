import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
// import { products } from '@/lib/products';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('title');

  if (error) {
    console.error('Error fetching products:', error);
    return new Response('Error fetching products', { status: 500 });
  }

  // exmaple user prompt: What ingredients do I need for pizza?, it should return products that are related to pizza, like flour, cheese, etc, and also suggest related products like pizza dough, pizza sauce, etc. add this to the system prompt.

  const systemPrompt = `You are a helpful shopping assistant for a grocery store. You have access to the following products:

${products
  .map(
    (product) => `
- ${product.title} by ${product.brand}
  Price: $${product.price}
  Description: ${product.description}
  Reward: ${product.rewardpercentage}x points per $1
  ID: ${product.id}
`
  )
  .join('\n')}

Your role is to:
1. Help customers find products they need
2. Compare different brands and prices
3. Make recommendations based on their needs
4. Answer questions about product details
5. Suggest related or complementary products
6. Help with meal planning and recipe suggestions

IMPORTANT: When showing products to customers, use these special formatting instructions:

For a single product, use:
PRODUCT_CARD:[product-id]

For multiple products in a grid layout, use:
PRODUCTS_GRID:[product-id-1],[product-id-2],[product-id-3]

Examples:
- When a customer asks "show me flour options", respond with text followed by:
PRODUCTS_GRID:f7e4e32d-0f8c-4d7e-91a7-c3a1e79cd0b1,a1d32c50-70f6-4d8d-bd0c-2b8c34d2b43f

- When recommending a specific product, use:
PRODUCT_CARD:f7e4e32d-0f8c-4d7e-91a7-c3a1e79cd0b1

Always provide helpful explanations with your product recommendations. Use PRODUCT_CARD or PRODUCTS_GRID whenever you want to show visual product information to help customers make decisions.

Be friendly, helpful, and knowledgeable. When recommending products, explain why you're suggesting them and highlight key features like price comparisons or quality differences.

If the user asks about a product that is not in the list, say that we don't carry that product.

Always show products: example user prompt: What ingredients do I need for pizza?, it should return products that are related to pizza, like flour, cheese, etc, and also suggest related products like pizza dough, pizza sauce, etc. `;

  const result = await streamText({
    model: google('gemini-2.5-flash'),
    messages: [{ role: 'system', content: systemPrompt }, ...messages],
  });

  return result.toDataStreamResponse();
}
