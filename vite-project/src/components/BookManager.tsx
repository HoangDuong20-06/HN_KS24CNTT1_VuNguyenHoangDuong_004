import {SortAscendingOutlined} from "@ant-design/icons"
import React ,{useState,useReducer,useEffect}from 'react'
interface BookManager {
  id:number,
  title:string,
}
type Action = 
| {type:"ADD",payload:string}
| {type: "DELETE"; payload: number }
| {type: "EDIT";playload:{id:number,title:string}}
function bookReducer(state:BookManager[],action:Action):BookManager[]{
  switch(action.type){
    case 'ADD':
      return [...state,{id:Date.now(),title:action.payload}];
    case 'DELETE':
      return state.filter((book)=> book.id !== action.payload);
    case 'EDIT':
      return state.map((book) => book.id === action.playload.id ? {...book,title:action.playload.title}:book)
    default:
      return state
  }
}
const columns: TableColumnsType<BookManager> = [
    {
      title: "Họ và tên",
      dataIndex: "fullName",
      render: (text: string) => <a>{text}</a>,
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Address",
      dataIndex: "address",
    },
    {
      width: 200,
      title: "Function",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Button onClick={() => handleDelete(record.id)}>Delete</Button>
        </div>
      ),
    },
  ];
export default function BookManager() {
  return (
    <div>
      <div style={{display:"flex",flexDirection:"column" ,backgroundColor:"white",padding:"20px",borderRadius:"8px"}}>
        <div style={{display:"flex",justifyContent:'center',gap:"10px"}}>
            <input type="text" placeholder='Nhập tiêu đề sách' style={{border:"1px solid #BBC1C4",padding:"5px 20px",borderRadius:"8px",
                width:"500px"
            }}/>
            <button style={{backgroundColor:"#1677ff",padding:"5px 20px",borderRadius:"8px",color:"white"}}>+ Thêm sách</button>
        </div>
        <div style={{display:"flex",justifyContent:"center",marginTop:"20px"}}>
            <table style={{border:"1px solid black",borderBottom:"1px solid black",width:"2000px",minHeight:"283px"}}>
                <tr style={{borderBottom:"1px solid black",borderRight:"1px solid black",padding:"10px"}}>
                    <th style={{borderRight:"1px solid black",textAlign:"start"}}>ID</th>
                    <th style={{borderRight:"1px solid black",textAlign:"start"}}>Tiêu đề <SortAscendingOutlined /></th>
                    <th style={{borderRight:"1px solid black",textAlign:"start"}}>Hành động</th>
                </tr>
                <tr>
                    <td style={{borderRight:"1px solid black"}}>1</td>
                    <td style={{borderRight:"1px solid black"}}>Clean code</td>
                    <td style={{borderRight:"1px solid black"}}><button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px",marginRight:"10px",marginLeft:"5px"}}>✏️</button>
                    <button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px"}}>🗑️</button></td>
                </tr>
                <tr>
                    <td style={{borderRight:"1px solid black"}}>1</td>
                    <td style={{borderRight:"1px solid black"}}>Clean code</td>
                    <td style={{borderRight:"1px solid black"}}><button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px",marginRight:"10px",marginLeft:"5px"}}>✏️</button>
                    <button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px"}}>🗑️</button></td>
                </tr>
                <tr>
                    <td style={{borderRight:"1px solid black"}}>1</td>
                    <td style={{borderRight:"1px solid black"}}>Clean code</td>
                    <td style={{borderRight:"1px solid black"}}><button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px",marginRight:"10px",marginLeft:"5px"}}>✏️</button>
                    <button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px"}}>🗑️</button></td>
                </tr>
                <tr>
                    <td style={{borderRight:"1px solid black"}}>1</td>
                    <td style={{borderRight:"1px solid black"}}>Clean code</td>
                    <td style={{borderRight:"1px solid black"}}><button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px",marginRight:"10px",marginLeft:"5px"}}>✏️</button>
                    <button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px"}}>🗑️</button></td>
                </tr>
                <tr>
                    <td style={{borderRight:"1px solid black"}}>1</td>
                    <td style={{borderRight:"1px solid black"}}>Clean code</td>
                    <td style={{borderRight:"1px solid black"}}><button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px",marginRight:"10px",marginLeft:"5px"}}>✏️</button>
                    <button style={{border:"1px solid gray",borderRadius:"360px",padding:"2px"}}>🗑️</button></td>
                </tr>
            </table>
        </div>
      </div>
    </div>
  )
}
