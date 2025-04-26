import useFetch from "../../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../../config/index";
import { toast } from "react-toastify";
import { userTermsAtom } from "../../../state/setting/termsCondition";

const useTermsCondition = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [terms, setTerms] = useRecoilState(userTermsAtom);

    const fetchTermsConditions = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getTerms`,
            });

            if (res) {
                setTerms(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchUpdateTerms = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}settings/updateTerms`,
                data
            });

            if (res) {
                toast.success(res?.message);
                setTerms(res?.updated);
                return { success: true, data: res?.updated };
            }
        } catch (error) {
            console.error("Error updating terms and conditions:", error);
            return { success: false, error };
        } finally {
            setLoading(false);
        }
    };

    return {
        terms,
        loading,
        fetchTermsConditions,
        fetchUpdateTerms,
    };
}

export default useTermsCondition