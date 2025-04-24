import React from 'react';
import DoctorDisplay from '../../Components/DoctorDisplay/DoctorDisplay';
import { useLoaderData } from 'react-router';
import Header from '../Header/Header';
import Service from '../Service/Service';

const Home = () => {
    const data = useLoaderData() 

    return (
        <div className='bg-gray-300 py-1'>
            <Header></Header>
            <DoctorDisplay data={data}></DoctorDisplay>
            <Service></Service>
        </div>
    );
};

export default Home;