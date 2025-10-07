'use client';
import { useEffect, useState, type ComponentType } from 'react';

import {useRouter, usePathname} from 'next/navigation';
import Swal from 'sweetalert2';

export function withAuth<P extends object>(Component: ComponentType<P>){
    return function AuthenticatedComponent(props: P){
        const router = useRouter();

        const Pathname= usePathname();
        const [isLoggedIn, setIsLoggedIn]= useState(false);

        useEffect(() => {
            if (localStorage.getItem('logged')=== 'true'){
                setIsLoggedIn(true);
            }else{

                if(Pathname !== '/'){
                    Swal.fire('Atenção', 'Você precisa estar logad0!', 'warning')
                    .then(()=> router.push('/'));
                }
            }
            },[router, Pathname]);

            if(!isLoggedIn){
                return null;
            }

            return <Component{...props}/>;
        };

    }