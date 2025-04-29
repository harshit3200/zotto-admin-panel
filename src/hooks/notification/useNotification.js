import  { useState } from 'react'
import useFetch from '../useFetch'
import { toast } from 'react-toastify';
import conf from '../../config';
import { useRecoilState } from 'recoil';
import { unReadNotificationState, usersTypeState } from '../../state/notificationState/notificationState';
import { readNotificationState } from '../../state/notificationState/notificationState';

const UseNotification = () => {
    const [ fetchData ] = useFetch();
    const [loading, setLoading] = useState(false);
    const [usersType, setUsersType] = useRecoilState(usersTypeState);
    const [readNotification, SetReadNotification] = useRecoilState(readNotificationState);
    const [unReadNotification, SetUnReadNotification] = useRecoilState(unReadNotificationState);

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

    const fetchReadNotification = async() => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}notification/getReadNotification`
            });
            if(res.success){
                console.log("res" , res)
                setLoading(false);
                SetReadNotification(res.notifications);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };

    const fetchUnReadNotification = async() => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}notification/getUnReadNotification`
            });
            if(res.success){
                console.log("res" , res)
                setLoading(false);
                SetUnReadNotification(res.notifications);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };

    const markNotification = async (id) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}notification/updateStatus/${id}`,
            });
            if (res) {
                console.log(res);
                return true; // 👈 Success
            } else {
                setLoading(false);
                toast.error("No response from server");
                return false;
            }
        } catch (err) {
            setLoading(false);
            console.log(err);
            toast.error("Failed to mark notification.");
            return false;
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
    addNotification, fetchUsersType, fetchReadNotification , markNotification , fetchUnReadNotification , unReadNotification , readNotification,  loading, usersType
  }
}

export default UseNotification
