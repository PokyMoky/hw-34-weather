import {useAppDispatch} from "../redux/hooks.ts";
import {fetchWeather} from "../redux/weatherActions.ts";
import {useEffect} from "react";

const Form = () => {
    const dispatch = useAppDispatch();
    const timeZoneParts = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/")
    const initialCity = timeZoneParts[timeZoneParts.length - 1];

    useEffect(() => {
        dispatch(fetchWeather(initialCity));
    }, [dispatch, initialCity]);

    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const city = fd.get("city")?.toString() || initialCity;
                dispatch(fetchWeather(city));
            }}>
                <input type="text" name={'city'} placeholder={'Enter your City'} />
                <button type="submit">Get weather</button>
            </form>
        </div>
    );
};

export default Form;