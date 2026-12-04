import { Sparkles } from '@react-three/drei';
import { useSettings } from '@/context/SettingsContext';
export default function StarField({ count = 300 }) {
 const light = useSettings().theme === 'light';
 return <group><Sparkles count={Math.ceil(count*.65)} scale={[6,5,4]} size={2.1} speed={.22} color={light?'#ffffff':'#c4b5fd'} opacity={.72}/><Sparkles count={Math.floor(count*.35)} scale={[6,5,3]} size={1.5} speed={.16} color={light?'#6756c6':'#7dd3fc'} opacity={.48}/></group>;
}
