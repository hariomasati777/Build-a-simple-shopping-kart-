# FreshCart AI 🛍️

**FreshCart AI** is a modern React-based shopping cart application. It goes beyond standard e-commerce functionality by integrating Google's Gemini API to provide intelligent, context-aware culinary suggestions based on the specific ingredients in your shopping basket.

## 🌟 Features

*   **Dynamic Product Catalog**: Browse a curated grid of fresh products with beautiful imagery and hover effects.
*   **Smart Cart Management**: 
    *   Smooth slide-out drawer interface.
    *   Real-time quantity adjustments and item removal.
    *   Instant calculation of subtotals, taxes, and final totals.
*   **🤖 AI Chef Integration**: 
    *   Analyzes the unique combination of ingredients currently in your cart.
    *   Uses the **Gemini 2.5 Flash** model to suggest creative dish names and preparation tips.
    *   Leverages structured JSON output for reliable and clean UI integration.
*   **Modern UI/UX**: 
    *   Fully responsive design optimized for mobile and desktop.
    *   Built with **Tailwind CSS** for a clean, aesthetic look.
    *   Smooth animations and transitions.

## 🏗️ Tech Stack

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **AI SDK**: `@google/genai` (Google Gemini API)

## 🚀 Getting Started

### Prerequisites

To utilize the AI features, you need a Google Gemini API key. You can obtain one from [Google AI Studio](https://aistudio.google.com/).

### Environment Configuration

The application uses the Google GenAI SDK and requires an API key to be accessible via the environment variables:

```env
API_KEY=your_google_gemini_api_key
```

### Usage

1.  **Browse**: Scroll through the list of artisan products like Sourdough, Heirlooms, and Olive Oil.
2.  **Add**: Click "Add to Cart" to select items.
3.  **Review**: Open the cart icon in the header to view your selection.
4.  **Ask AI**: In the cart summary panel, click **"Ask AI Chef for a Tip"**. The app will send your current ingredients to Gemini and display a custom cooking suggestion!

## 📂 Project Structure

*   **`App.tsx`**: Main application entry point managing global state.
*   **`components/`**:
    *   `ProductList.tsx`: Displays the grid of available products.
    *   `ShoppingCart.tsx`: The slide-over drawer component.
    *   `CartItem.tsx`: Individual line items with quantity controls.
    *   `CartSummary.tsx`: Handles cost calculations and the AI Chef interface.
*   **`services/geminiService.ts`**: Encapsulates the logic for communicating with the Gemini API.
*   **`constants.ts`**: Contains mock product data.
*   **`types.ts`**: TypeScript interfaces ensuring type safety across the app.

## 🤖 AI Implementation Details

The project uses the `gemini-2.5-flash` model for low latency and high quality. It requests a structured JSON response to ensure the "Title" and "Suggestion" can be perfectly rendered in the UI.

```typescript
// Example Prompt Logic
contents: `I have the following ingredients in my shopping cart: ${ingredients}. Suggest a simple, creative dish name...`
```

---

*Built with React & Gemini.*
