import React, { useEffect, useState } from 'react';

const UsersReviews = () => {
    const [usersReviews, setUsersReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/users/reviews`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch users and reviews');
                }

                return res.json();
            })
            .then(data => {
                setUsersReviews(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load users and reviews');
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
                    Users and Reviews
                </h2>

                <p className="text-sm opacity-70 mb-4">
                    All users and their reviews
                </p>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Review</th>
                                <th>Rating</th>
                            </tr>
                        </thead>

                        <tbody>
                            {usersReviews.map((item, index) => (
                                <tr key={`${item._id}-${index}`}>

                                    <th>
                                        {index + 1}
                                    </th>

                                    <td className="font-semibold">
                                        {item.name}
                                    </td>

                                    <td>
                                        {item.email}
                                    </td>

                                    <td>
                                        {item.review || (
                                            <span className="text-gray-400">
                                                No review
                                            </span>
                                        )}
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

export default UsersReviews;