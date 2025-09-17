import { Redirect, Slot } from 'expo-router';

const _layout = () => {
    const isAuth = false;
    if(!isAuth) return <Redirect href={'/(auth)/sign-in'}/>
	return <Slot />;
};

export default _layout;
