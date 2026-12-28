import styles from '@/pages/cart/cart-page.module.css';
import { useCart, useCartActions } from '@/store/slices/cart/hook';

export const CartPage = () => {
  return (
    <div className={styles.wrapper}>
      <table style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>-</th>
            <th>Count</th>
            <th>+</th>
            <th>Sum</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          <CartElements />
        </tbody>
      </table>
    </div>
  );
};

const CartElements = () => {
  const { cart } = useCart();
  const { minusCount, plusCount, removeItem } = useCartActions();
  return cart.map((e, i) => {
    const price = e.data.price;
    const count = e.count;
    return (
      <tr key={e.id}>
        <td className="text-end">{i + 1}</td>
        <td>{e.data.title}</td>
        <td className="text-end">{e.data.price}</td>
        <td className="text-center">
          <button className="btn btn-sm btn-primary" onClick={() => minusCount(e.data)}>
            -
          </button>
        </td>
        <td className="text-end">{e.count}</td>
        <td className="text-center">
          <button className="btn btn-sm btn-primary" onClick={() => plusCount(e.data)}>
            +
          </button>
        </td>
        <td className="text-end">{Number(price * count).toFixed(2)}</td>
        <td className="text-center">
          <button className="btn btn-sm btn-danger" onClick={() => removeItem(e.id)}>
            Remove
          </button>
        </td>
      </tr>
    );
  });
};
