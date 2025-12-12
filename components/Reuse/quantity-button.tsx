export default function QuantityButton({quantity,onChange}: {quantity:number,onChange: (qty: number) => Promise<void>;}) {

 const  increaseQty = ()=>{
  onChange(quantity+1);
 }
  const  decreaseQty = ()=>{
  onChange(quantity-1);
 }
      return(

          <div className="flex items-center w-fit text-primary border rounded-sm overflow-hidden h-[50px]">
 <button
  type="button"
  onClick={decreaseQty}
  className={`px-3 h-full text-lg font-semibold 
    ${quantity <= 1 ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
  disabled={quantity <= 1}
>
    –
  </button>

  <input
    type="number"
    value={quantity }
     onChange={(e) => {
      const val = Number(e.target.value);
      if (!isNaN(val) && val >= 1) {
        onChange(val);
      }
    }}
    className="w-14 text-center outline-none border-x border-gray-200 "
  />
 

  <button
    type="button"
    onClick={increaseQty}
    className="px-3 h-full text-lg font-semibold cursor-pointer "
  >
    +
  </button>


       
        </div>
        
      )
      
      
}