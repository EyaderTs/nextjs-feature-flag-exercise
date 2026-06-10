import type { Environment, FlagFilters, FlagType } from '@shared/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { X, SlidersHorizontal } from 'lucide-react'

interface FlagFiltersProps {
  filters: FlagFilters
  onChange: (filters: FlagFilters) => void
  onClear: () => void
}

const ENVIRONMENTS: Environment[] = ['development', 'staging', 'production']
const FLAG_TYPES: FlagType[] = ['release', 'experiment', 'operational', 'permission']

function countActiveFilters(filters: FlagFilters): number {
  return Object.values(filters).filter(v => v !== undefined && v !== '').length
}

export function FlagFiltersBar({ filters, onChange, onClear }: FlagFiltersProps) {
  const activeCount = countActiveFilters(filters)

  return (
    <div className="mb-6 space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filters</span>
          {activeCount > 0 && (
            <Badge variant="secondary" className="h-5 px-1.5 text-xs">
              {activeCount}
            </Badge>
          )}
        </div>

        {/* Name search */}
        <Input
          placeholder="Search by name..."
          value={filters.name ?? ''}
          onChange={e => onChange({ ...filters, name: e.target.value || undefined })}
          className="h-8 w-48"
        />

        {/* Environment */}
        <Select
          value={filters.environment ?? 'all'}
          onValueChange={val =>
            onChange({ ...filters, environment: val === 'all' ? undefined : (val as Environment) })
          }
        >
          <SelectTrigger className="h-8 w-40">
            <SelectValue placeholder="Environment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All environments</SelectItem>
            {ENVIRONMENTS.map(env => (
              <SelectItem key={env} value={env}>
                {env.charAt(0).toUpperCase() + env.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status */}
        <Select
          value={filters.enabled === undefined ? 'all' : String(filters.enabled)}
          onValueChange={val =>
            onChange({
              ...filters,
              enabled: val === 'all' ? undefined : val === 'true',
            })
          }
        >
          <SelectTrigger className="h-8 w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="true">Enabled</SelectItem>
            <SelectItem value="false">Disabled</SelectItem>
          </SelectContent>
        </Select>

        {/* Type */}
        <Select
          value={filters.type ?? 'all'}
          onValueChange={val =>
            onChange({ ...filters, type: val === 'all' ? undefined : (val as FlagType) })
          }
        >
          <SelectTrigger className="h-8 w-36">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {FLAG_TYPES.map(type => (
              <SelectItem key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Owner search */}
        <Input
          placeholder="Filter by owner..."
          value={filters.owner ?? ''}
          onChange={e => onChange({ ...filters, owner: e.target.value || undefined })}
          className="h-8 w-40"
        />

        {/* Clear all */}
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-8 px-2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Clear all
          </Button>
        )}
      </div>

      {/* Active filter chips */}
      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5 text-xs">
          {filters.name && (
            <Badge variant="outline" className="gap-1">
              Name: {filters.name}
              <button onClick={() => onChange({ ...filters, name: undefined })} className="ml-0.5 hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </Badge>
          )}
          {filters.environment && (
            <Badge variant="outline" className="gap-1">
              Env: {filters.environment}
              <button onClick={() => onChange({ ...filters, environment: undefined })} className="ml-0.5 hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </Badge>
          )}
          {filters.enabled !== undefined && (
            <Badge variant="outline" className="gap-1">
              Status: {filters.enabled ? 'Enabled' : 'Disabled'}
              <button onClick={() => onChange({ ...filters, enabled: undefined })} className="ml-0.5 hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </Badge>
          )}
          {filters.type && (
            <Badge variant="outline" className="gap-1">
              Type: {filters.type}
              <button onClick={() => onChange({ ...filters, type: undefined })} className="ml-0.5 hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </Badge>
          )}
          {filters.owner && (
            <Badge variant="outline" className="gap-1">
              Owner: {filters.owner}
              <button onClick={() => onChange({ ...filters, owner: undefined })} className="ml-0.5 hover:text-destructive">
                <X className="h-2.5 w-2.5" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
