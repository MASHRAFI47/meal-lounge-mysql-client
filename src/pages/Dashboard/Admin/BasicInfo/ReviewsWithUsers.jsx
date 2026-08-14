import React, { useEffect, useState } from 'react';

const ReviewsWithUsers = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/reviews/users`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch reviews');
                }

                return res.json();
            })
            .then(data => {
                setReviews(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load reviews');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center py-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-error">
                {error}
            </div>
        );
    }

    return (
        <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

                <h2 className="card-title text-2xl mb-2">
                    All Reviews
                </h2>

                <p className="text-sm opacity-70 mb-4">
                    All reviews with matching user information
                </p>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>User Name</th>
                                <th>Email</th>
                                <th>Meal</th>
                                <th>Review</th>
                                <th>Rating</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reviews.map((item, index) => (
                                <tr key={index}>

                                    <th>
                                        {index + 1}
                                    </th>

                                    <td className="font-semibold">
                                        {item.name || (
                                            <span className="text-gray-400">
                                                User not found
                                            </span>
                                        )}
                                    </td>

                                    <td>
                                        {item.email || (
                                            <span className="text-gray-400">
                                                No email
                                            </span>
                                        )}
                                    </td>

                                    <td>
                                        {item.title}
                                    </td>

                                    <td>
                                        {item.review}
                                    </td>

                                    <td>
                                        {item.rating ? (
                                            <span className="badge badge-warning font-bold">
                                                ⭐ {Number(item.rating).toFixed(1)}
                                            </span>
                                        ) : (
                                            <span className="badge badge-ghost">
                                                N/A
                                            </span>
                                        )}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
};

export default ReviewsWithUsers;