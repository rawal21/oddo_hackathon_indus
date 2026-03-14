import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useLoginMutation } from './authApi';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from './authSlice';
import { toast } from 'react-toastify';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const schema = yup.object().shape({
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().required('Password is required'),
});

type FormData = yup.InferType<typeof schema>;

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: yupResolver(schema),
    });

    const [login, { isLoading }] = useLoginMutation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const onSubmit = async (data: FormData) => {
        try {
            const result = await login(data).unwrap();
            dispatch(setCredentials(result));
            toast.success('Logged in successfully!');
            navigate('/dashboard/products');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Login failed');
        }
    };

    return (
        <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-8">
                Sign in to your account
            </h2>
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <Input
                    label="Email address"
                    type="email"
                    autoComplete="email"
                    {...register('email')}
                    error={errors.email}
                />
                <Input
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    {...register('password')}
                    error={errors.password}
                />

                <Button type="submit" isLoading={isLoading}>
                    Sign in
                </Button>

                <div className="text-right">
                    <Link to="/auth/forgot-password" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Forgot password?
                    </Link>
                </div>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Not have an account?{' '}
                    <Link to="/auth/register" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
