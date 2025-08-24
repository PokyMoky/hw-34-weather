import './App.css'
import Form from "./components/Form.tsx";
import Weather from "./components/Weather.tsx";
// import {useEffect} from "react";
// import {useAppDispatch} from "./redux/hooks.ts";
// import {fetchWeather} from "./redux/weatherActions.ts";

function App() {
    // const initialCity = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/")[1];
    // const dispatch = useAppDispatch();
    //
    // useEffect(() => {
    //     dispatch(fetchWeather(initialCity));
    // }, [dispatch, initialCity]);

  return (
    <main>
      <Form />
      <Weather />
    </main>
  )
}

export default App
