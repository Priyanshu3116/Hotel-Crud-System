import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal';

const Home = () => {
    let [allHotel, setAllHotel] = useState([])
    let [show, setShow] = useState(false)
    let [hotel, setHotel] = useState({})
    let handleClose = () => setShow(false);
    let handleOpen = () => setShow(true);
    useEffect(() => {
        axios
            .get("http://localhost:3000/api/v1/hotel")
            .then(response => {
                // console.log(response.data)
                setAllHotel(response.data.result)
            })


    }, [])

    let askDelete = (obj) => {
        setHotel(obj)
        handleOpen()
    }

    let confirmDelete = () => {
        axios
            .delete("http://localhost:3000/api/v1/hotel/" + hotel._id)
            .then(response => {
                console.log(response.data)
            })
        setAllHotel(prev => prev.filter(item=>item._id != hotel._id));
        handleClose();

    }
    return (
        <>
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-12">
                        <h3 className='text-center'>List of All Hotels</h3>
                        <br />
                        <NavLink to='/add' className='btn btn-primary '>Add Hotels</NavLink>

                        <table className=" table table-hover table-striped table-dark table-borderd">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>title</th>
                                    <th>Price</th>
                                    <th>City</th>
                                    <th>Edit</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    allHotel.map((item, index) => <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.title}</td>
                                        <td>{item.price}</td>
                                        <td>{item.city}</td>
                                        <td><NavLink to={"/edit/"+item._id} className='btn btn-warning'>Edit</NavLink></td>
                                        <td><button onClick={() => askDelete(item)} className='btn btn-danger'>Delete</button></td>
                                    </tr>)
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>




            <Modal show={show} onHide={handleClose} animation={false}>
                <Modal.Header closeButton>
                    <Modal.Title>Delet {hotel.title} !</Modal.Title>
                </Modal.Header>
                <Modal.Body>are you sure to delet {hotel.title} hotel !</Modal.Body>
                <Modal.Footer>
                    <button className='btn btn-primary'>Close</button>
                    <button onClick={confirmDelete} className='btn btn-danger'>Delete</button>
                </Modal.Footer>
            </Modal>

        </>
    )
}

export default Home;