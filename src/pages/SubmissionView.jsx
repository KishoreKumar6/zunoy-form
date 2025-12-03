import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from "axios";


const SubmissionView = () => {

    const [data, setData] = useState(null)
    const { id } = useParams();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const token =
                "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA4NTI2NDIsImlhdCI6MTc2MDY3MjY0Mn0.6eAfGOEr6dV4G13_ZSfSTR0R_7wZChu8WI03BsHT82T-wV8Br_iNnjca2oKqgPOA9wDf6IiXj63jXKocpsb2NA";

            try {
                const res = await axios.get(
                    `https://dev-api.zunoy.com/api/v1/zf/project/322/form/348/viewSubmission?id=${id}`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );

                setData(res.data || []);
            } catch (err) {
                console.error("Error fetching form data:", err);

            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <span className="text-gray-500">Loading...</span>
            </div>
        );
    }
    console.log(data?.data.formId)

    console.log("dataview", data)
    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className='flex justify-between'>
                <button
                    className="hover:underline hover:cursor-pointer mr-4"
                    onClick={() => window.history.back()}
                >
                    &larr; Back
                </button>
                <div className='space-x-3'>
                    <button className='text-red-500 border px-3 py-1 rounded-md hover:cursor-pointer hover:bg-red-50'>
                        Move to Spam
                    </button>
                    <button className='bg-red-500 text-white px-4 py-1 rounded-md hover:cursor-pointer hover:bg-red-600'>Delete</button>
                </div>
            </div>

            <section>
                <div className='border border-gray-300 max-h-[100%] mt-5 rounded-lg'>
                    <div className='px-6 py-6 text-xl font-bold border-b border-gray-300 flex justify-between'>
                        <p>#{data?.relId}</p>
                        <p className='text-[90%]'>
                            {new Date(data?.created_at).toLocaleString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                                hour: "numeric",
                                minute: "numeric",
                            })}
                        </p>
                    </div>

                    {/* {data} */}
                    <div className='py-3'>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>FormId</p>
                            <p>"{data?.data.formId}"</p>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>FormId</p>
                            <p>"{data?.data.message}"</p>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>metadata</p>
                            <div>{data?.data?.metadata &&
                                Object.entries(data.data.metadata).map(([key, value]) => (
                                    <p key={key}>
                                        {key} : "{String(value)}""
                                    </p>
                                ))}
                            </div>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>ProjectId</p>
                            <p>"{data?.data.projectId}"</p>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>Status</p>
                            <p>"{data?.data.status}"</p>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>SubmittedAt</p>
                            <p>"{data?.data.submittedAt}"</p>
                        </div>
                        <div className='px-6 py-2'>
                            <p className='font-bold'>SubmittedBy</p>
                            <div>{data?.data?.submittedBy &&
                                Object.entries(data.data.submittedBy).map(([key, value]) => (
                                    <p key={key}>
                                        {key} : "{String(value)}""
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className='h-[100%] border-gray-300 mt-5 rounded-lg border'>
                    <div>
                        <div className='text-xl font-bold border-b p-6 border-gray-300'>
                            metadata
                        </div>
                        <div>
                            <div className='grid lg:grid-cols-3 sm:grid-cols-2 px-6 py-5'>
                                <div>
                                    <p>Submitted Id</p>
                                    <p className='text-gray-500'>{data?.relId}</p>
                                </div>
                                <div className='mt-3 lg:mt-0'>
                                    <p>Submitted At</p>
                                    <p className='text-gray-500'><p className='text-[90%]'>
                                        {new Date(data?.created_at).toLocaleString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                            hour: "numeric",
                                            minute: "numeric",
                                        })}
                                    </p></p>
                                </div>
                                <div className='mt-5 lg:mt-0'>
                                    <p>Category</p>
                                    <p className='text-gray-500'>{data?.category}</p>
                                </div>
                                <div className='mt-5 lg:mt-3'>
                                    <p>Location</p>
                                    <p className='text-gray-500'>{data?.loc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>


        </div>
    )
}

export default SubmissionView