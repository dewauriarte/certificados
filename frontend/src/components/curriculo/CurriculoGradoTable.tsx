import { BookOpen, GripVertical, Trash2, Plus, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { CurriculoGradoWithRelations } from "@/types/curriculoGrado.types"

interface CurriculoGradoTableProps {
  curriculo: CurriculoGradoWithRelations[]
  gradoNombre?: string
  anioLectivo?: number
  isLoading?: boolean
  onAsignarAreas?: () => void
  onEliminarArea?: (id: string) => void
  canEdit?: boolean
}

export function CurriculoGradoTable({
  curriculo,
  gradoNombre,
  anioLectivo,
  isLoading,
  onAsignarAreas,
  onEliminarArea,
  canEdit = true,
}: CurriculoGradoTableProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="h-8 w-48 bg-muted/50 rounded animate-pulse" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted/50 rounded animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  const sortedCurriculo = [...curriculo].sort((a, b) => a.orden - b.orden)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Currículo - {gradoNombre || 'Grado'}
            </CardTitle>
            {anioLectivo && (
              <CardDescription>
                Año Lectivo: {anioLectivo}
              </CardDescription>
            )}
          </div>
          {canEdit && onAsignarAreas && (
            <Button onClick={onAsignarAreas} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Asignar Áreas
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {sortedCurriculo.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Sin áreas asignadas</h3>
            <p className="text-muted-foreground text-sm max-w-md mb-4">
              Este grado no tiene áreas curriculares asignadas para el año lectivo seleccionado.
            </p>
            {canEdit && onAsignarAreas && (
              <Button onClick={onAsignarAreas} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Asignar Áreas
              </Button>
            )}
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  {canEdit && <TableHead className="w-12"></TableHead>}
                  <TableHead className="w-16">Orden</TableHead>
                  <TableHead className="w-32">Código</TableHead>
                  <TableHead>Área Curricular</TableHead>
                  <TableHead className="w-40">Tipo</TableHead>
                  {canEdit && <TableHead className="w-20 text-right">Acciones</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedCurriculo.map((item) => (
                  <TableRow key={item.id}>
                    {canEdit && (
                      <TableCell>
                        <button
                          className="cursor-grab hover:text-primary"
                          title="Arrastrar para reordenar"
                        >
                          <GripVertical className="h-4 w-4" />
                        </button>
                      </TableCell>
                    )}
                    <TableCell className="font-medium">
                      <Badge variant="outline">{item.orden}</Badge>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {item.areacurricular?.codigo || 'N/A'}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{item.areacurricular?.nombre || 'Sin nombre'}</span>
                        {item.areacurricular?.escompetenciatransversal && (
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.areacurricular?.escompetenciatransversal ? (
                        <Badge variant="secondary" className="text-xs">
                          <Star className="h-3 w-3 mr-1 text-yellow-500 fill-yellow-500" />
                          Transversal
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          Regular
                        </Badge>
                      )}
                    </TableCell>
                    {canEdit && (
                      <TableCell className="text-right">
                        {onEliminarArea && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEliminarArea(item.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        {sortedCurriculo.length > 0 && (
          <div className="mt-4 text-sm text-muted-foreground">
            Total de áreas: {sortedCurriculo.length} (
            {sortedCurriculo.filter(c => c.areacurricular?.escompetenciatransversal).length} transversales,{' '}
            {sortedCurriculo.filter(c => !c.areacurricular?.escompetenciatransversal).length} regulares)
          </div>
        )}
      </CardContent>
    </Card>
  )
}
