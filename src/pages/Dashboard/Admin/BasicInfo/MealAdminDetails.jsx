import React, { useEffect, useState } from 'react';

const MealAdminDetails = () => {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/meals/admin-details`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch meal admin details');
                }

                return res.json();
            })
            .then(data => {
                setMeals(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load meal admin details');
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
                    Meal Admin Details
                </h2>

                <p className="text-sm opacity-70 mb-4">
                    Meal information with its admin details
                </p>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Meal</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Rating</th>
                                <th>Likes</th>
                                <th>Admin</th>
                                <th>Admin Email</th>
                                <th>User Role</th>
                            </tr>
                        </thead>

                        <tbody>
                            {meals.map((meal, index) => (
                                <tr key={meal._id}>

                                    <th>
                                        {index + 1}
                                    </th>

                                    <td className="font-semibold">
                                        {meal.title}
                                    </td>

                                    <td className="capitalize">
                                        {meal.category}
                                    </td>

                                    <td>
                                        {Number(meal.price).toFixed(2)}
                                    </td>

                                    <td>
                                        <span className="badge badge-warning">
                                            ⭐ {Number(meal.rating).toFixed(1)}
                                        </span>
                                    </td>

                                    <td>
                                        {meal.likes}
                                    </td>

                                    <td>
                                        {meal.user_name || meal.adminName || (
                                            <span className="text-gray-400">
                                                Unknown
                                            </span>
                                        )}
                                    </td>

                                    <td>
                                        {meal.adminEmail}
                                    </td>

                                    <td>
                                        <span className="badge badge-info">
                                            {meal.user_role || 'N/A'}
                                        </span>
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

export default MealAdminDetails;