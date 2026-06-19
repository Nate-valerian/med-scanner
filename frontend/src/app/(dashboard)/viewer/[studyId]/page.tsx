import {DicomViewer, DicomViewerModeType} from "@/components";

interface StudyViewerPageProps {
  params: {
    studyId: string;
  };
  searchParams: {
    dicomUrl?: string;
    seriesId?: string;
    mode?: DicomViewerModeType;
  };
}

export default async function StudyViewerPage({params, searchParams}: StudyViewerPageProps) {
  return (
    <DicomViewer
      dicomUrl={searchParams.dicomUrl}
      studyInstanceUid={params.studyId}
      seriesInstanceUid={searchParams.seriesId}
      mode={searchParams.mode}
    />
  );
}
