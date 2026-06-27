import axios from 'axios'
import { options, Popular_Movei } from '../utils/Constant'
import { useDispatch } from 'react-redux'
import { getPopularMovei } from '../redux/moveiSlice'

const usePopularMovei = async() => {
    let dispatch = useDispatch()
    try {
        const response = await axios.get(Popular_Movei, options)
        dispatch(getPopularMovei(response.data.results))
    } catch (error) {
        console.log(error)
    }
}
export default usePopularMovei
