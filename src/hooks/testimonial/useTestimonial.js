import  { useState } from 'react'
import useFetch from '../useFetch'
import { toast } from 'react-toastify';
import conf from '../../config';
import { useRecoilState } from 'recoil';
import { testimonialDetailsState, testimonialState, testimonialStatusState } from '../../state/testimonialState/testimonialState';

const UseNotification = () => {
    const [ fetchData ] = useFetch();
    const [loading, setLoading] = useState(false);
    const [testimonial, setTestimonial] = useRecoilState(testimonialState);
    const [testimonialDetails, setTestimonialDetails] = useRecoilState(testimonialDetailsState);
    const [status, setStatus] = useRecoilState(testimonialStatusState);

    const addTestimonial = async(data) => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "POST",
                url: `${conf.apiBaseUrl}testimonial/createTestimonial`,
                data
            });
            if(res.success){
                setLoading(false);
                console.log(res);
                toast?.success(res.message);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };

    const fetchTestimonial = async(limit, page, search) => {
        setLoading(true);
        try{
            const params = new URLSearchParams({
                limit: limit,
                page: page,
                search: search,
                sortOrder: "desc"
              });
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}testimonial/getAllTestimonials?${params}`,
            });
            if(res.success){
                setLoading(false);
                toast.success(res.message);
                setTestimonial(res);
            }
        }catch(err){
            toast.error(err.message);
            setLoading(false);
        }
    };

    const fetchTestimonialById = async(id) => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}testimonial/getTestimonialById/${id}`,
            });
            if(res.success){
                setLoading(false);
                toast.success(res.message);
                setTestimonialDetails(res.data);
            }
        }catch(err){
            toast.error(err.message);
            setLoading(false);
        }
    };

    const updateTestimonial = async(data,id) => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}testimonial/updateTestimonial/${id}`,
                data
            });
            if(res.success){
                setLoading(false);
                console.log(res);
                toast?.success(res.message);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };    

     const deleteTestimonial = async(id) => {
        setLoading(true);
        try{
            const res = await fetchData({
                method: "DELETE",
                url: `${conf.apiBaseUrl}testimonial/deleteTestimonial/${id}`,
            });
            if(res.success){
                setLoading(false);
                console.log(res);
                toast?.success(res.message);
            }
        }catch(err){
            toast.error(err.message);
            console.log(err);
            setLoading(false);
        }
    };    

    const testimonialStatus = async() => {
        setLoading(true);
        console.log("sdjabs")
        try{
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}testimonial/getTestimonialStatus`,
            });
            if(res.success){
                console.log(res);
                setLoading(false);
                toast.success(res.message);
                setStatus(res.statuses);
            }
        }catch(err){
            toast.error(err.message);
            setLoading(false);
        }
    };

    const resetTestimonial = () => {
        setTestimonialDetails(null)
      }

  return {
    fetchTestimonial, fetchTestimonialById, addTestimonial, updateTestimonial, testimonialStatus, loading,
    testimonial, testimonialDetails, status, deleteTestimonial, resetTestimonial
  }
}

export default UseNotification
