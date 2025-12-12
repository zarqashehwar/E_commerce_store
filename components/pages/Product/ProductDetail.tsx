import { ProductDetailProps } from "@/types";
import ProductVariantForm from "./Form";
import { FC } from "react";



const ProductDetail: FC<ProductDetailProps> = (product) => {
  const {title, price,description,_id} = product.product;
  return (
    <div className="font-sans">
      <div className="max-w-3xl ">

        {/* Product Header */}
        <h1 className="text-2xl font-medium tracking-tight mb-1">
          {title}
        </h1>
        <p className="text-lg font-normal mb-4 text-primary">
          $ {price?.toFixed(2)}
        </p>
        
        <ProductVariantForm userId="1" productId={_id} productName={title} price={price}/>

        {/* Product Description */}
        <div className="space-y-3 text-primary text-base">
          <h2 className="text-xl sm:text-2xl font-medium text-primary tracking-tight">
           {title}
          </h2>
          <p >
            {description}
          </p>
          <p>
            Wonderful indoor plant and easy to care. Nephrolepis exaltata is one of the excellent indoor plant for absorbing toxins and producing oxygen. Perfect for the office environment where it helps to absorb radioactivity and static energy created by digital equipment and computers.
          </p>
          <p>
            Likes a shady position indoors.
          </p>
          <p>
            This plant will trap significant levels of potentially damaging toxic particles from its surroundings. It also gives out oxygen. The Sword fern also helps to humidify a room so the indoor climate is improved. Easy to care for, just water regularly and feed during the growing season (March to September). Considered to be non-toxic to pets.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;