import { PhaserGame } from './PhaserGame';
import { start } from './game/gap-glider/main';

function App()
{
    return (
        <div id="app">
            <PhaserGame start={start} />
        </div>
    )
}

export default App
