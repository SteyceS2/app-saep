'use client';
import { useEffect, useState } from "react";
import {useRouter} from 'next/navigation';
import { withAuth } from "../components/withAuth";

function Dashboard(){
    const router = useRouter();
    const [userName, setUserName] = useState(' ');


    useEffect(() => {
        const name = localStorage.getItem('userName');
        if(name){
            setUserName(name);
        }
    }, []);

    const handleLougout = () => {
        localStorage.removeItem('logged');
        localStorage.removeItem('userName');
        router.push('/');
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Dashboard</h1>
            {userName && <p> Bem-vindo, {userName}!</p>}

            <button
            onClick={handleLougout}
            className="bg-red-500 text-white rounded cursor-pointer hover bg-amber-300"
            >
                sair
            </button>
        </div>
    );
}
export default withAuth(Dashboard)
