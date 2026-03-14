import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterMutation } from './authApi';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from './authSlice';
import { toast } from 'react-toastify';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password')], 'Passwords must match')
        .required('Confirm password is required'),
});

type FormData = yup.InferType<typeof schema>;

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: yupResolver(schema),
    });

    const [registerReq, { isLoading }] = useRegisterMutation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const onSubmit = async (data: FormData) => {
        try {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { confirmPassword, ...registerData } = data;
            const result = await registerReq(registerData).unwrap();
            dispatch(setCredentials(result));
            toast.success('Registration successful!');
            navigate('/dashboard/products');
        } catch (err: any) {
            toast.error(err?.data?.message || 'Registration failed');
        }
    };

    return (
        <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-8">
                Create a new account
            </h2>
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <Input
                    label="Name"
                    type="text"
                    autoComplete="name"
                    {...register('name')}
                    error={errors.name}
                />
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
                    autoComplete="new-password"
                    {...register('password')}
                    error={errors.password}
                />
                <Input
                    label="Confirm Password"
                    type="password"
                    autoComplete="new-password"
                    {...register('confirmPassword')}
                    error={errors.confirmPassword}
                />

                <Button type="submit" isLoading={isLoading}>
                    Sign up
                </Button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link to="/auth/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
