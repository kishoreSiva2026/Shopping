import Navigation from "./Navigation";
import Products from "./Products";
import "./Main.css";

function Main({ changeValue }) {

  const data = {
    name: "Hoodies",
    source:
      "https://tse3.mm.bing.net/th/id/OIP.4-nl5nXRIqCOzjvBUUrMPAHaJQ?pid=Api&P=0&h=180",};
    const data2 ={ name: "Shirts",
    source:
      "https://sp.yimg.com/ib/th?id=OPAC.PhCDwQkdT%2fy3tA474C474&o=5&pid=21.1&w=160&h=105",
  };

  const addToCart = (item) => {
    changeValue((prev) => [...prev, item]);
  };

  return (
    <div id="Main_Container">
      <Navigation />

      <div id="Products_Main">
        <Products props={data} changeValue={addToCart} />
        <Products props={data2} changeValue={addToCart} />
        <Products props={data} changeValue={addToCart} />
        <Products props={data2} changeValue={addToCart} />
        <Products props={data} changeValue={addToCart} />
        <Products props={data2} changeValue={addToCart} />
        <Products props={data} changeValue={addToCart} />
        <Products props={data2} changeValue={addToCart} />
        <Products props={data} changeValue={addToCart} />
        <Products props={data2} changeValue={addToCart} />
      </div>


      <div id="Shooping_img">
        <img src="https://static.vecteezy.com/system/resources/thumbnails/045/729/459/small_2x/a-young-man-stands-with-arms-outstretched-holding-multiple-shopping-bags-he-is-looking-at-the-camera-with-a-neutral-expression-png.png" alt="" />
      </div>
    </div>
  );
}

export default Main;
