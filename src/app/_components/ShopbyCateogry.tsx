
import Link from 'next/link';
import Image from 'next/image'; 
import { getAllcateogries } from '@/service/cateogries';

export default async function ShopByCategory() {
  const categories = await getAllcateogries();

  return (
    <section className="w-10/12 mx-auto p-5">
      <div className="flex justify-between items-end mb-8">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full" />
          <h2 className="text-3xl font-bold text-gray-800">
            Shop By <span className="text-emerald-600">Category</span>
          </h2>
        </div>
        <Link 
          href="/categories" 
          className="text-emerald-600 font-medium hover:underline transition-all"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories.map((item) => (
          <Link 
            href={`/categories/${item.slug || item._id}`} 
            key={item._id} 
            className="group border-2 border-transparent hover:border-emerald-500 shadow-lg hover:shadow-2xl p-4 rounded-2xl transition-all duration-300 bg-white text-center"
          >
            <div className="relative w-20 h-20 mx-auto mb-3">
              <img 
                className="w-full h-full object-cover rounded-full" 
                src={item.image} 
                alt={item.name} 
              />
            </div>
            <h3 className="text-gray-700 font-semibold truncate px-2 group-hover:text-emerald-600">
              {item.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}