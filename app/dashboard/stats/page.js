import BenchAnalytics from '../benchAnalytics/page'
import SquatAnalysis from '../squatAnalysis/page'
import DeadAnalytics from '../deadAnalysis/page';
export default function Page() {
    return (
        <div className="dashboard-grid">
            <section className="chart-card">
                <div className="card-title">Bench Press Stats</div>
                <BenchAnalytics />
            </section>
            <section className="chart-card">
                <div className="card-title">Barbell Squat Stats</div>
                <SquatAnalysis />
            </section>
            <section className="chart-card">
                <div className="card-title">Deadlift Stats</div>
                <DeadAnalytics />
            </section>
        </div>
    );
}