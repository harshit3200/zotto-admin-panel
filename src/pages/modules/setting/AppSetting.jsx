import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LeftArrow from "../../../assets/LeftArrow.svg"; // Import your LeftArrow image
import useTermsCondition from '../../../hooks/setting/termsCondition/useTermsCondition';
import usePrivacyPolicy from '../../../hooks/setting/privacyPolicy/usePrivacyPolicy';
import useAboutUs from '../../../hooks/setting/aboutUs/useAboutUs';
import SanitizedHTML from '../../../utils/SanitizedHTML';

const AppSetting = () => {
  const { terms, loading, fetchTermsConditions, } = useTermsCondition();
  const { policy, fetchPrivacyPolicy } = usePrivacyPolicy();
  const { fetchAboutUs, aboutUs } = useAboutUs();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTermsConditions();
    fetchPrivacyPolicy();
    fetchAboutUs();
  }, []);

  const goToEditTerm = () => {
    navigate('/app-setting/editTerm');
  };
  const goToEditAboutUs = () => {
    navigate('/app-setting/AboutUs');
  };
  // const goToEditRefer = () => {
  //   navigate('/app-setting/ReferAndEarn');
  // };

  const goToEditPrivacy = () => {
    navigate('/app-setting/editPrivacy');
  };

  return (
    <><div className="flex gap-4 items-center bg-white py-4 px-4 my-2">
      <h1 className="text-3xl font-semibold my-4">Setting</h1>
    </div>
      <div className="bg-white py-4 flex flex-col gap-4">

        {/* Price */}
        <div className="flex gap-4  bg-white px-4 my-2 mx-2 rounded-md ">
          <div className="page-content">
            <div className="flex mb-2">
              <div className="ps-0">
                <b className="text-black font-semibold text-2xl my-3">
                  Set Emergency Delivery Fees
                </b>
              </div>
            </div>

            {/* Terms and Conditions Content */}
            <div className=" break-words flex items-center rounded-md justify-between md:px-6 px-5 md:w-[75vw] max-md:gap-36 border border-gray-300">
              <p className=" text-lg">$10</p>
              <div className=" my-2">
                <div className="space-x-2 flex justify-center items-center">
                  <button
                    className=" border-2 border-gray-300 mt-2 rounded-md font-[500] px-20 py-2 bg-pink-300"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Term and Condition Section */}
        <div className="flex gap-4 items-center bg-white py-4 px-4 my-2 mx-6 border border-gray-300 rounded-md">
          <div className="page-content">
            <div className="flex mb-2">
              <div className="ps-0">
                <b className="text-black font-semibold text-2xl my-3">
                  Terms and Conditions
                </b>
              </div>
            </div>

            {/* Terms and Conditions Content */}
            <div className="mt-2 text-base leading-6 break-words mx-8">
              <ul className='flex flex-col gap-2 list-disc'>
                <li className='text-md'>
                  <SanitizedHTML html={terms?.content || ''} />
                </li>
              </ul>
            </div>

            <div className="w-full flex justify-start my-4">
              <div className="space-x-2">
                <button
                  onClick={goToEditTerm}
                  className=" border-2 border-gray-400 mt-2 rounded-md font-[500] px-20 py-2 "
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Policy Section */}
        <div className="flex gap-4 items-center bg-white py-4 px-4 my-2 mx-6 border border-gray-300 rounded-md">
          <div className="page-content">
            <div className="flex mb-2">
              <div className="ps-0">
                <b className="text-black font-semibold text-2xl my-3">
                  Privacy Policy
                </b>
              </div>
            </div>

            {/* Privacy Content */}
            <div className="mt-2 text-base leading-6 break-words mx-8">
              <ul className='flex flex-col gap-2 list-disc'>
                <li className='text-md'>
                  <SanitizedHTML html={policy?.content || ''} />
                </li>
              </ul>
            </div>

            <div className="w-full flex justify-start my-4">
              <div className="space-x-2">
                <button
                  onClick={goToEditPrivacy}
                  className=" border-2 border-gray-400 mt-2 rounded-md font-[500] px-20 py-2 "
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div className="flex gap-4 items-center bg-white py-4 px-4 my-2 mx-6 border border-gray-300 rounded-md">
          <div className="page-content">
            <div className="flex mb-2">
              <div className="ps-0">
                <b className="text-black font-semibold text-2xl my-3">
                  About Us
                </b>
              </div>
            </div>

            {/* About Us Content */}
            <div className="mt-2 text-base leading-6 break-words mx-8">
              <ul className='flex flex-col gap-2 list-disc'>
                <li className='text-md'>
                  <SanitizedHTML html={aboutUs?.content || ''} />
                </li>
              </ul>
            </div>

            <div className="w-full flex justify-start my-4">
              <div className="space-x-2">
                <button
                  onClick={goToEditAboutUs}
                  className=" border-2 border-gray-400 mt-2 rounded-md font-[500] px-20 py-2 "
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        </div>


      </div></>
  );
};

export default AppSetting;
