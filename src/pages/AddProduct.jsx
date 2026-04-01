import { useState } from "react";
import { supabase } from "../api/supabaseClient";
import ImageUpload from "../components/ImageUpload";

export default function AddProduct() {
  const [name,setName] = useState("");
  const [price,setPrice] = useState("");
  const [desc ,setDesc] = useState("");
  const [file,setFile] = useState(null);

  const DEMO_USER = "DEMO_USER_001";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!name || !price || !file) {
      alert("Fill all fields");
      return;
    }

    // upload image
    const fileName = Date.now() + "_" + file.name;

    const { error: uploadError } = await supabase
      .storage
      .from("product-images")
      .upload(fileName, file);

    if(uploadError) {
      alert(uploadError.message);
      return;
    }

    // get url
    const { data } = supabase
      .storage
      .from("product-images")
      .getPublicUrl(fileName);

    // insert db
    const { error } = await supabase
      .from("products")
      .insert([
        {
          name,
          price,
          desc,
          image_url: data.publicUrl,
          user_id: DEMO_USER
        }
      ]);

    if(error) {
      alert(error.message);
      return;
    }

    alert("Product added!");

    setDesc("");
    setName("");
    setPrice("");
    setFile(null);
  };

  

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Product</h2>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/>
      <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price"/>
      <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description"/>
      <ImageUpload setFile={setFile}/>
      <button>Add</button>
    </form>
  );
}