import React, { useState } from 'react'
import useFetch from '../useFetch'
import { toast } from 'react-toastify';
import conf from '../../config';
import { useRecoilState } from 'recoil';
import { usersTypeState } from '../../state/notificationState/notificationState';

const UseNotification = () => {
    const [ fetchData ] = useFetch();
    const [loading, setLoading] = useState(false);
    const [usersType, setUsersType] = useRecoilState(usersTypeState);

    const fetchUsersType = async() => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}notification/getUsersType`
            });
            if(res.success){
                setLoading(false);
                toast?.success(res.message);
                setUsersType(res.usersType);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };

    const addNotification = async(data) => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "POST",
                url: `${conf.apiBaseUrl}notification/addNotification`,
                data
            });
            if(res.success){
                setLoading(false);
                toast.success(res.message);
                /* console.log(res); */
            }
        }catch(err){
            toast.error(err.message);
            setLoading(false);
            console.log(err);
        }
    };

  return {
    addNotification, fetchUsersType, loading, usersType
  }
}

export default UseNotification
