interface ProductPriceProps {
  cost: number;
}

export const ProductPrice = (props: ProductPriceProps) => {
  return <div>${Number(props.cost).toFixed(2)}</div>;
};
