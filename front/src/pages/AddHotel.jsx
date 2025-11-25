import React from 'react'
import {useParams, NavLink, useNavigate } from 'react-router-dom'
import {useFormik} from  'formik'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'


const AddHotel = () => {
    let navigate = useNavigate()
    let param=useParams();
    let [hotel,setHotel]=useState({
        title:"",
        price:"",
        city:""
    })
    useEffect(()=>{
        if(param.id){
            axios
            .get("http://localhost:3000/api/v1/hotel/"+param.id)
            .then(response=>{
                // console.log(response)
                setHotel(response.data.result)
                
            })
        }
    },[param.id])

    let hotelFrm = useFormik({
        initialValues : hotel,
        enableReinitialize :true,
        onSubmit:(formData)=>{
            // console.log(formData)
            if(param.id){
                axios
            .put("http://localhost:3000/api/v1/hotel/"+param.id ,formData)
            .then(response=>{
                console.log(response.data.result)
                navigate('/')
            })
            }
            else{
                axios
            .post("http://localhost:3000/api/v1/hotel",formData)
            .then(response=>{
                navigate('/')
            })
            }
        }

        
    })
    return (
        <>
            <div className="container my-5">
                <form onSubmit={hotelFrm.handleSubmit}>
                <div className="row">
                    <div className="col-md-8 offset-md-2">
                        <h3 className='text-center'> {param.id ? 'Update' : 'Add New' } Hotels</h3>
                        <br />
                        <NavLink to='/' className='btn btn-primary'>Back</NavLink>
                        <br />
                        <div className="my-2">
                            <label >Hotel Title</label>
                            <input name='title' onChange={hotelFrm.handleChange} value={hotelFrm.values.title} type="text" className='form-control' />
                        </div>
                        <div className="my-2">
                            <label >Hotel Price</label>
                            <input name='price' onChange={hotelFrm.handleChange} value={hotelFrm.values.price} type="text" className='form-control' />
                        </div>
                        <div className="my-2">
                            <label >City</label>
                            <input name='city' onChange={hotelFrm.handleChange} value={hotelFrm.values.city} type="text" className='form-control' />
                        </div>
                        <div className='d-grid'>
                        <button className='btn btn-primary' type='submit'>{param.id ? 'Update' : 'Add'}</button>

                        </div>

                    </div>
                </div>
                </form>
            </div>
        </>
    )
}

export default AddHotel