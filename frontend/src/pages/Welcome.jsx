
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import Button from '../components/Button'

function Welcome() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F6F0] p-6">

      <Logo />

      <p className="mt-6 text-slate-500 text-center max-w-md">
        A personal companion for your everyday recovery.
      </p>

      <div className="mt-8">
        <Button onClick={() => navigate('/roles')}>
          Get Started
        </Button>
      </div>

    </div>
  )
}

export default Welcome
