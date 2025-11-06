interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image?: string;
  onAddToCart?: () => void;
}

export default function MenuCard({
  name,
  description,
  price,
  image = "☕",
  onAddToCart,
}: MenuCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="h-48 bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-6xl">
        {image}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-dark mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex justify-between items-center">
          <span className="text-primary font-bold text-lg">{price}</span>
          <button
            onClick={onAddToCart}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition text-sm font-medium"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
