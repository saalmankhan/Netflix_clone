import axios from 'axios'
import { options, Top_Rated_Movei } from '../utils/Constant'
import { useDispatch } from 'react-redux'
import { getTopRatedMovei } from '../redux/moveiSlice'

const useTopRatedMovei = async() => {

    let dispatch = useDispatch()
    try {
        const response = await axios.get(Top_Rated_Movei, options)
        dispatch(getTopRatedMovei(response.data.results))
    } catch (error) {
        console.log(error)
    }
}

export default useTopRatedMovei

