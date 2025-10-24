import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import { BookOpen, Edit, Trash2, MoreVertical, ToggleLeft, ToggleRight, ArrowUpDown, CheckCircle2, XCircle } from "lucide-react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Card } from "@/components/ui/card"
import type { AreaCurricular } from "@/types/areaCurricular.types"

interface AreaCurricularListProps {
  areas: AreaCurricular[]
  isLoading?: boolean
  onEdit?: (area: AreaCurricular) => void
  onView?: (id: string) => void
  onMarcarTransversal?: (id: string, esTransversal: boolean) => void
  onToggleActivo?: (id: string) => void
  onDelete?: (id: string) => void
}

export function AreaCurricularList({
  areas,
  isLoading,
  onEdit,
  onView,
  onMarcarTransversal,
  onToggleActivo,
  onDelete,
}: AreaCurricularListProps) {
  const [sorting, setSorting] = useState<SortingState>([])

  // Definir columnas
  const columns: ColumnDef<AreaCurricular>[] = [
    {
      accessorKey: "codigo",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Código
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => (
        <div className="font-semibold">{row.getValue("codigo")}</div>
      ),
    },
    {
      accessorKey: "nombre",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Nombre
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
      cell: ({ row }) => <div>{row.getValue("nombre")}</div>,
    },
    {
      accessorKey: "orden",
      header: "Orden",
      cell: ({ row }) => <div className="text-center">{row.getValue("orden")}</div>,
    },
    {
      accessorKey: "escompetenciatransversal",
      header: "Transversal",
      cell: ({ row }) => {
        const esTransversal = row.getValue("escompetenciatransversal") as boolean
        return (
          <Badge variant={esTransversal ? 'default' : 'outline'}>
            {esTransversal ? 'SÍ' : 'NO'}
          </Badge>
        )
      },
    },
    {
      accessorKey: "activo",
      header: "Estado",
      cell: ({ row }) => {
        const activo = row.getValue("activo") as boolean
        return (
          <Badge variant={activo ? 'default' : 'secondary'}>
            {activo ? 'ACTIVO' : 'INACTIVO'}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      header: () => <div className="text-right">Acciones</div>,
      cell: ({ row }) => {
        const area = row.original
        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(area)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                {onMarcarTransversal && (
                  <DropdownMenuItem 
                    onClick={() => onMarcarTransversal(area.id, !area.escompetenciatransversal)}
                  >
                    {area.escompetenciatransversal ? (
                      <><XCircle className="h-4 w-4 mr-2" />Desmarcar Transversal</>
                    ) : (
                      <><CheckCircle2 className="h-4 w-4 mr-2" />Marcar Transversal</>
                    )}
                  </DropdownMenuItem>
                )}
                {onToggleActivo && (
                  <DropdownMenuItem onClick={() => onToggleActivo(area.id)}>
                    {area.activo ? (
                      <><ToggleLeft className="h-4 w-4 mr-2" />Desactivar</>
                    ) : (
                      <><ToggleRight className="h-4 w-4 mr-2" />Activar</>
                    )}
                  </DropdownMenuItem>
                )}
                {onDelete && !area.activo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => onDelete(area.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Eliminar
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )
      },
    },
  ]

  // Configurar tabla
  const table = useReactTable({
    data: areas,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  if (isLoading) {
    return (
      <Card>
        <div className="p-8">
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-muted/50 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </Card>
    )
  }

  if (areas.length === 0) {
    return (
      <Card>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-muted p-4 mb-4">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No hay áreas curriculares</h3>
          <p className="text-muted-foreground text-sm max-w-md">
            No se encontraron áreas curriculares registradas.
            Crea una para comenzar.
          </p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No hay resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Paginación */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length > 0 && (
            <>
              Mostrando{' '}
              {table.getState().pagination.pageIndex *
                table.getState().pagination.pageSize +
                1}{' '}
              a{' '}
              {Math.min(
                (table.getState().pagination.pageIndex + 1) *
                  table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length
              )}{' '}
              de {table.getFilteredRowModel().rows.length} áreas curriculares
            </>
          )}
        </div>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={(e) => {
                  e.preventDefault()
                  table.previousPage()
                }}
                className={!table.getCanPreviousPage() ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
            {Array.from({ length: table.getPageCount() }, (_, i) => i + 1)
              .filter((page) => {
                const current = table.getState().pagination.pageIndex + 1
                return (
                  page === 1 ||
                  page === table.getPageCount() ||
                  (page >= current - 1 && page <= current + 1)
                )
              })
              .map((page, index, array) => {
                const showEllipsisBefore = index > 0 && array[index - 1] !== page - 1
                return (
                  <>
                    {showEllipsisBefore && (
                      <PaginationItem key={`ellipsis-${page}`}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    )}
                    <PaginationItem key={page}>
                      <PaginationLink
                        isActive={page === table.getState().pagination.pageIndex + 1}
                        onClick={(e) => {
                          e.preventDefault()
                          table.setPageIndex(page - 1)
                        }}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  </>
                )
              })}
            <PaginationItem>
              <PaginationNext
                onClick={(e) => {
                  e.preventDefault()
                  table.nextPage()
                }}
                className={!table.getCanNextPage() ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}
