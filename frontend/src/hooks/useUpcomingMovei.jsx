import axios from 'axios'
import { options, Upcoming_Movei} from '../utils/Constant'
import { useDispatch } from 'react-redux'
import { getUpComingMovei } from '../redux/moveiSlice'

const useUpcomingMovei = async() => {

    let dispatch = useDispatch()
    try {
        const response = await axios.get(Upcoming_Movei, options)
        dispatch(getUpComingMovei(response.data.results))
    } catch (error) {
        console.log(error)
    }
}

export default useUpcomingMovei

