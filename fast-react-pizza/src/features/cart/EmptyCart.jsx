import LinkButton from "../../ui/LinkButton";

function EmptyCart() {
  return (
    <div className="p-5">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <p className="mt-3 text-lg font-semibold">
        Your cart is still empty. Start adding some pizzas :)
      </p>
    </div>
  );
}

export default EmptyCart;
