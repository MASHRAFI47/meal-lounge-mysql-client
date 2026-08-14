import React, { useEffect, useState } from 'react';

const MealCategorySummary = () => {
    const [categorySummary, setCategorySummary] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/meals/category-summary`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch category summary');
                }

                return res.json();
            })
            .then(data => {
                setCategorySummary(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load category summary');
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
                    Meal Category Summary
                </h2>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Category</th>
                                <th>Total Meals</th>
                                <th>Average Price</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categorySummary.map((item, index) => (
                                <tr key={item.category}>
                                    <th>{index + 1}</th>

                                    <td className="font-semibold capitalize">
                                        {item.category}
                                    </td>

                                    <td>
                                        {item.total_meals}
                                    </td>

                                    <td>
                                        {Number(item.average_price).toFixed(2)}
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

export default MealCategorySummary;