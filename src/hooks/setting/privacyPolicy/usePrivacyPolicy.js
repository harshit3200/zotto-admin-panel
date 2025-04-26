import useFetch from "../../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../../config/index";
import { toast } from "react-toastify";
import { userPolicyAtom } from "../../../state/setting/privacyPolicy";

const usePrivacyPolicy = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [policy, setPolicy] = useRecoilState(userPolicyAtom);

    const fetchPrivacyPolicy = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getPrivacy`,
            });

            if (res) {
                setPolicy(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };

    const updatePrivacyPolicy = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}settings/updatePrivacy`,
                data
            });

            if (res) {
                toast.success(res?.message);
                setPolicy(res?.updated);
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
        policy,
        loading,
        fetchPrivacyPolicy,
        updatePrivacyPolicy,
    };
}

export default usePrivacyPolicy