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
                url: `${conf.apiBaseUrl}privacyAndPolicy/get`,
            });

            if (res) {
                setPolicy(res?.privacyPolicy);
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
                url: `${conf.apiBaseUrl}privacyAndPolicy/edit`,
                data: {
                    title: data.title,
                    content: data.content,
                },
            });

            if (res) {
                toast.success(res?.message);
                setPolicy(res?.updatedPrivacy);
                return { success: true, data: res?.updatedPrivacy };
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