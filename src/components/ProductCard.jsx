// import { Link } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function ProductCard({ product }) {
//   const { addToCart } = useCart();

//   return (
//     <div className="border p-3 rounded">
//       <img src={product.image} className="h-32 w-full object-cover" />
//       <h3 className="font-bold">{product.name}</h3>
//       <p>{product.price} so'm</p>

//       <div className="flex gap-2 mt-2">
//         <Link
//           to={`/product/${product.id}`}
//           className="text-blue-500"
//         >
//           Detail
//         </Link>
//         <button
//           onClick={() => addToCart(product)}
//           className="bg-black text-white px-3"
//         >
//           Add
//         </button>
//       </div>
//     </div>
//   );
// }
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img
        src={product.image}
        className="h-48 w-full object-cover rounded mb-4"
      />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-blue-600 font-bold mb-3">
        {product.price.toLocaleString()} so‘m
      </p>

      <div className="flex gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 text-center border border-blue-600 text-blue-600 rounded py-1"
        >
          Detail
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-blue-600 text-white rounded py-1"
        >
          Add
        </button>
      </div>
    </div>
  );
}
