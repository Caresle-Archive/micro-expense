import { useDropzone } from "react-dropzone"
import { useCallback } from "react"
import Icons from "../../../components/shared/icons"
import { twMerge } from "tailwind-merge"
import { useExpenseStore } from "../_states/expense.state"

interface FileDropzoneProps {
	isInvalid?: boolean
}

export default function FileDropzone({ isInvalid }: FileDropzoneProps) {
	const { item, update } = useExpenseStore(state => state)
	const onDrop = useCallback(
		(acceptedFiles: File[]) => {
			update({
				item: {
					...item,
					meta: {
						file: acceptedFiles[0],
					},
				},
			})
		},
		[item, update]
	)

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
	})

	const DropFilesHere = () => {
		return (
			<>
				<Icons.Misc.FileDownload className="size-12" />

				<p>Drop the files here ...</p>
			</>
		)
	}

	const DragNDropText = () => {
		return (
			<>
				<Icons.Misc.FileDownload className="size-12" />
				<p>Drag 'n' drop some files here, or click to select files</p>
			</>
		)
	}

	const FileDisplay = () => {
		return (
			<>
				<Icons.Misc.FileDownload className="size-12" />
				<p>File: {item?.meta?.file?.name}</p>
			</>
		)
	}

	return (
		<div
			{...getRootProps()}
			className={twMerge(
				`flex-1 bg-gray-100 rounded-lg border-2 border-slate-300 border-dashed text-slate-500 flex flex-col justify-center items-center select-none transition-all
					dark:bg-foreground-100 dark:border-foreground-200 dark:text-foreground-500
				`,
				isDragActive &&
					"bg-blue-50 border-blue-300 dark:border-blue-500 dark:bg-blue-500/10",
				isInvalid &&
					"border-danger-500 dark:border-danger-500 bg-danger-100 dark:bg-danger-500/10 text-danger dark:text-danger"
			)}
		>
			<input {...getInputProps()} />
			{item?.meta?.file ? (
				<FileDisplay />
			) : isDragActive ? (
				<DropFilesHere />
			) : (
				<DragNDropText />
			)}
		</div>
	)
}
