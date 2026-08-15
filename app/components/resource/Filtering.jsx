"use client";
import { useState } from "react";
export default function Filter({resource}){
    const[category,SetCategory]=useState("All");

    let filtered;

 
if (category === "All") {
    filtered = resource;
}
else {
    filtered = resource.filter((resources) =>
        resources.category === category
    );
}

const [search, SetSearch] = useState("");

filtered = filtered.filter((resource) =>
    resource.title.toLowerCase().includes(search.toLowerCase())
);

    return(
        <section>
            <section>
            <input className="border outline-none w-[80%] h-[60px] lg:mx-[100px] mx-[50px] my-[30px] rounded-[20px] text-white bg-blue-200 border-blue-600 hover:border-blue-500" placeholder="Search resources..." value={search} onChange={(e)=>SetSearch(e.target.value)}></input>
        </section>
          <section className="lg:flex lg:mx-[100px] justify-center items-center lg:gap-[20px] lg:text-[20px] grid grid-cols-4 text-[12px]">

            <button className="transition-all duration-200 hover:text-blue-600"  onClick={()=>SetCategory("All")}>All</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Programming")} >Programming</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Mathematics")}>Mathematics</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Computer Science")}>Computer Science</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Web Development")}>Web Development</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Database")}>Database</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Networking")}>Networking</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Career")}>Career</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Design")}>Design</button>
            <button className="transition-all duration-200 hover:text-blue-600" onClick={()=>SetCategory("Science")}>Science</button>
        </section>
        <section className="grid  grid-cols-1 lg:grid-cols-[repeat(3,400px)] lg:my-[40px] lg:mx-[100px] mx-[30px] lg:gap-[70px] my-[20px]">
            {filtered.map((resource)=>(
                 <div className=" w-[450px] border-2 border-solid border-blue-200 hover:shadow-[10px_10px_10px_#D9E2EC] rounded-3xl p-[10px] transition-all duration-300 hover:-translate-y-[10px] mb-[15px]" key={resource.id}>
                    <h1 className="text-center text-[20px] text-blue-950">{resource.title}</h1>
                    <p>{resource.category}</p>
                    <p>{resource.description}</p>
                    <p>{resource.type}</p>
                    <p>{resource.level}</p>
                    <p>{resource.websiteName}</p>
                   <a href={resource.website} target="_blank">
        Explore...
    </a>
                 </div>
            ))}
        
           
        </section>
        </section>
    )
}