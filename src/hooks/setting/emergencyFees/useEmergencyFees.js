import useFetch from "../../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../../config/index";
import { toast } from "react-toastify";
import { emergencyFeesAtom } from "../../../state/setting/emergencyFees";

const useEmergencyFees = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [emergencyFees, setEmergencyFees] = useRecoilState(emergencyFeesAtom);

    const fetchEmergencyFees = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getEmergencyFee`,
            });

            if (res) {
                setEmergencyFees(res?.data);
            }
        } catch (error) {
            console.error("Error fetching emergency fees:", error);
        } finally {
            setLoading(false);
        }
    }

    const fetchUpdateEmergencyFees = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}settings/updateEmergencyFee`,
                data,
            });

            if (res) {
                toast.success(res?.message);
                setEmergencyFees(res?.updated);
                return { success: true, data: res?.updated };
            }
        } catch (error) {
            console.error("Error updating emergency fees:", error);
            return { success: false, error };
        } finally {
            setLoading(false);
        }
    };

    return {
        emergencyFees,
        loading,
        fetchEmergencyFees,
        fetchUpdateEmergencyFees,
    };
}

export default useEmergencyFees