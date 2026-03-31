"use client"
import { useRef, useState } from "react";
export default function Home(){
    const [inputs,setInputs]=useState({title:'',price:'',Ads:'',Taxes:'',count:'',discount:'',category:''})
    const [table,setTable]=useState([]);
    const [editedIndex,setEditedIndex]=useState(null);
    const [SearchMood,setmood]=useState('title');
    const [searchvalue,setvalue]=useState('');
    function deleteOne(i){
        const currentTable=[...table];
        currentTable.splice(i,1);
        setTable([...currentTable]);
    }
    const filteredTable = table.filter((item)=>{
    if(SearchMood === 'title'){
        return item.title.toLowerCase().includes(searchvalue.toLowerCase());
    } else {
        return item.category.toLowerCase().includes(searchvalue.toLowerCase());
    }
});
    return(
        <div className=" h-screen w-screen overflow-y-scroll overflow-x-hidden bg-gray-800 flex flex-col items-center gap-12">
            <header >
                <h1 className="text-white font-extrabold text-3xl tracking-wider p-2.5">Product Management System</h1>
            </header>
            <main>
                <div className="inputs-container">
                    <input type="text" placeholder="Title..." className="inputs title"name="title" value={inputs.title} onChange={(e)=>setInputs({...inputs,title:e.target.value})}/>
                    <input type="number" placeholder="Price..."name="price" className="inputs price"value={inputs.price} onChange={(e)=>setInputs({...inputs,price:Number(e.target.value)})} />
                    <input type="number" placeholder="Ads..."name="Ads" className="inputs ads" value={inputs.Ads} onChange={(e)=>setInputs({...inputs,Ads:Number(e.target.value)})}/>
                    <input type="number" className="inputs taxe"name="Taxes" placeholder="Taxes..." value={inputs.Taxes} onChange={(e)=>setInputs({...inputs,Taxes:Number(e.target.value)})}/>
                    <input type="number" className="inputs count"name="count" placeholder="Quantity..."value={inputs.count} onChange={(e)=>setInputs({...inputs,count:Number(e.target.value)})}/>
                    <input type="number" placeholder="Discount..."name="discount" className="inputs discount"value={inputs.discount} onChange={(e)=>setInputs({...inputs,discount:Number(e.target.value)})}/>
                    <input type="text" placeholder="Category..."name="category" className="inputs category"value={inputs.category} onChange={(e)=>setInputs({...inputs,category:e.target.value})}/>
                    <span className=" total bg-red-600 rounded-full">
                        <p className="text-white font-bold">Toatal:{inputs.price+inputs.Taxes+inputs.Ads-inputs.discount}</p>
                    </span>
                    <button className="create bg-purple-700 rounded-full p-2.5 text-2xl font-bold tracking-wider focus:bg-purple-500 hover:shadow-lg hover:shadow-purple-400 duration-300 mb-6" 
                        onClick=
                        {()=>{
    
                            if(editedIndex===null){
                                setTable([...table,{...inputs}]);
                            }
                            else{
                                const newtable=[...table];
                                newtable[editedIndex].title=inputs.title;
                                newtable[editedIndex].price=inputs.price;
                                newtable[editedIndex].Ads=inputs.Ads;
                                newtable[editedIndex].Taxes=inputs.Taxes;
                                newtable[editedIndex].category=inputs.category;
                                newtable[editedIndex].count=inputs.count;
                                 newtable[editedIndex].discount=inputs.discount;
                                setTable([...newtable]); 
                                setEditedIndex(null);   
                        }}}>
                        {editedIndex===null?"Create":"Update"}
                    </button>
                    <button className="delete-all bg-purple-700 rounded-full p-2.5 text-2xl font-bold tracking-wider focus:bg-purple-500 hover:shadow-lg hover:shadow-purple-400 duration-300 mb-6" onClick={()=>{setTable([])}}>Delete All</button>
                    <button className="reset bg-purple-700 rounded-full p-2.5 text-2xl font-bold tracking-wider focus:bg-purple-500 hover:shadow-lg hover:shadow-purple-400 duration-300" onClick={()=>{setInputs({title:'',price:'',Ads:'',Taxes:'',count:'',discount:'',category:''})}}>Reset</button>
                    <input type="text" placeholder="Search..." className="inputs search"value={searchvalue} onChange={(e)=>setvalue(e.target.value)}/>
                    <button className="name create bg-purple-700 rounded-full p-2.5 text-2xl font-bold tracking-wider focus:bg-purple-500 hover:shadow-lg hover:shadow-purple-400 duration-300" onClick={()=>{setmood('title');setvalue('')}}>Search By title</button>
                    <button className="cate create bg-purple-700 rounded-full p-2.5 text-2xl font-bold tracking-wider focus:bg-purple-500 hover:shadow-lg hover:shadow-purple-400 duration-300" onClick={()=>{setmood('category');setvalue('')}}>Search By Category</button>
                </div>
                <table className="w-screen mt-10">
                    <thead className="text-2xl text-white border-4 rounded-full border-white">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Taxes</th>
                            <th>Ads</th>
                            <th>Discount</th>
                            <th>Category</th>
                            <th>total</th>
                            <th>Quantity</th>
                            <th>Vendre</th>
                            <th>Update</th>
                            <th>Delete</th>
                            <th>Disponibility</th>
                        </tr>
                    </thead>
                    <tbody className="text-center font-medium text-purple-300 border-4 border-white">{filteredTable.map((input)=>{
                        const realIndex = table.indexOf(input);
                        return(
                        <tr key={realIndex} className="border-4 border-white">
                            <td>{realIndex}</td>
                            <td>{input.title}</td>
                            <td>{input.price}</td>
                            <td>{input.Taxes}</td>
                            <td>{input.Ads}</td>
                            <td>{input.discount}</td>
                            <td>{input.category}</td>
                            <td>{input.price+input.Taxes+input.Ads-input.discount}</td>
                            <td>{input.count}</td>
                            <td><button className="rounded-full text-white bg-purple-950 p-2.5" onClick={()=>{
                                const UpdateCount=[...table]
                                if(input.count>0){
                                    UpdateCount[realIndex]={
                                        ...UpdateCount[realIndex],
                                        count:UpdateCount[realIndex].count-1
                                    }
                                }
                                setTable(UpdateCount)
                            }
                            }
                            >Vendre</button></td>
                            <td><button className="rounded-full text-white bg-purple-950 p-2.5" onClick={()=>{
                                setEditedIndex(realIndex);
                                setInputs({...input});
                            }}>Update</button></td>
                            <td><button className="rounded-full text-white bg-purple-950 p-2.5"disabled={input.count === 0} onClick={()=>deleteOne(realIndex)}>Delete</button></td>
                            <td><span className={`rounded-full text-white  p-2.5 ${input.count>0?'bg-green-600':'bg-red-500'}`}>{input.count>0?'Disponible':'Rupture de stock'}</span></td>
                        </tr>
                        );
                    })}
                    </tbody>
                </table>
            </main>
        </div>
    );
}