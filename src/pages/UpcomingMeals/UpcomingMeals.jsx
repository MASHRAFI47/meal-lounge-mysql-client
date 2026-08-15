import { useQuery } from "@tanstack/react-query"
import useAxiosCommon from "../../hooks/useAxiosCommon"
import UpcomingMealCard from "../../components/Cards/UpcomingMealCard"
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner"
import useAuth from "../../hooks/useAuth"

const UpcomingMeals = () => {
  const { user } = useAuth()
  const axiosCommon = useAxiosCommon()
  const { data: meals = [], isLoading, refetch } = useQuery({
    queryKey: ["meals", user?.email],
    queryFn: async () => {
      const { data } = await axiosCommon.get('/meals')
      return data
    }
  })


  // meals less than 10 likes
  const filteredMeals = meals.filter(meal => meal.likes < 10);

  if (isLoading) return <LoadingSpinner />

  return (
    <section className="bg-[#f5eddf] py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 container mx-auto">
        {
          filteredMeals.length === 0 ? <span className="pt-10 font-semibold text-xl">No upcoming meals yet</span> : ""
        }
        {
          filteredMeals.map(meal => <UpcomingMealCard key={meal?._id} meal={meal} refetch={refetch} />)
        }
      </div>
    </section>
  )
}

export default UpcomingMeals