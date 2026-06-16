import { Waves, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import type { TsunamiAlert } from '../../types';

interface TsunamiAlertCardProps {
  alert: TsunamiAlert;
  compact?: boolean;
}

const statusConfig = {
  WARNING: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30', badge: 'bg-red-600' },
  WATCH: { icon: AlertTriangle, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30', badge: 'bg-orange-600' },
  ADVISORY: { icon: Waves, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30', badge: 'bg-yellow-600' },
  INFORMATION: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30', badge: 'bg-blue-600' },
  ALL_CLEAR: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30', badge: 'bg-green-600' },
};

export default function TsunamiAlertCard({ alert, compact = false }: TsunamiAlertCardProps) {
  const config = statusConfig[alert.status] ?? statusConfig.INFORMATION;
  const IconComp = config.icon;

  if (compact) {
    return (
      <div className={`rounded-lg border p-3 ${config.bg}`}>
        <div className="flex items-start gap-2">
          <IconComp size={15} className={`${config.color} mt-0.5 flex-shrink-0`} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded text-white ${config.badge}`}>
                {alert.status.replace('_', ' ')}
              </span>
              <span className="text-xs text-slate-300 truncate">{alert.affected_area}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {new Date(alert.alert_time).toLocaleString('id-ID', {
                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-xl border p-5 ${config.bg}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <IconComp size={20} className={config.color} />
          <span className={`text-sm font-bold px-2.5 py-1 rounded-full text-white ${config.badge}`}>
            {alert.status.replace('_', ' ')}
          </span>
        </div>
        {alert.magnitude && (
          <span className="text-slate-300 text-sm">M{alert.magnitude}</span>
        )}
      </div>

      <h3 className={`font-semibold text-base mb-2 ${config.color}`}>
        {alert.affected_area}
      </h3>

      {alert.description && (
        <p className="text-slate-300 text-sm mb-3">{alert.description}</p>
      )}

      <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
        <div>
          <span className="text-slate-500">Alert Time</span>
          <p className="text-slate-300">
            {new Date(alert.alert_time).toLocaleString('id-ID', {
              day: 'numeric', month: 'short', year: 'numeric',
              hour: '2-digit', minute: '2-digit',
            })}
          </p>
        </div>
        {alert.latitude && (
          <div>
            <span className="text-slate-500">Coordinates</span>
            <p className="text-slate-300 font-mono">
              {Number(alert.latitude).toFixed(3)}, {Number(alert.longitude).toFixed(3)}
            </p>
          </div>
        )}
        <div>
          <span className="text-slate-500">Source</span>
          <p className="text-slate-300">{alert.source}</p>
        </div>
        <div>
          <span className="text-slate-500">Status</span>
          <p className={alert.is_active ? 'text-red-400' : 'text-green-400'}>
            {alert.is_active ? 'Active' : 'Resolved'}
          </p>
        </div>
      </div>
    </div>
  );
}
