import useFetch from "../../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../../config/index";
import { toast } from "react-toastify";
import { aboutUsAtom } from "../../../state/setting/aboutUs";

const useAboutUs = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [aboutUs, setAboutUs] = useRecoilState(aboutUsAtom);

    const fetchAboutUs = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getAboutUs`,
            });
            if (res) {
                setAboutUs(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateAboutUs = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}settings/updateAboutUs`,
                data
            });
            if (res) {
                setAboutUs(res?.updated);
                toast.success(res?.message);
                return { success: true, data: res?.updated };
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
            return { success: false, error };
        } finally {
            setLoading(false);
        }
    };

    return { fetchAboutUs, updateAboutUs, aboutUs, loading }
}

export default useAboutUs