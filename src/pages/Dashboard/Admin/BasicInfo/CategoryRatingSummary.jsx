import React, { useEffect, useState } from 'react';

const CategoryRatingSummary = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/meals/category-rating-summary`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch category ratings');
                }

                return res.json();
            })
            .then(data => {
                setCategories(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load category ratings');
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

                <h2 className="card-title text-2xl mb-4">
                    Highly Rated Meal Categories
                </h2>

                <p className="text-sm opacity-70 mb-4">
                    Categories with an average rating of 4 or higher
                </p>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Category</th>
                                <th>Average Rating</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categories.map((item, index) => (
                                <tr key={item.category}>
                                    <th>
                                        {index + 1}
                                    </th>

                                    <td className="font-semibold capitalize">
                                        {item.category}
                                    </td>

                                    <td>
                                        <div className="badge badge-warning">
                                            {Number(item.average_rating).toFixed(2)}
                                        </div>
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

export default CategoryRatingSummary;