import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials';
import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import {
    useEditBusinessCover,
    useEditBusinessProfile,
    useGetBusinessImages,
} from 'apis/settings/Business/business';
import { ChangeEvent, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TFile } from 'types/common';

export const LogoAndBrandingContent = ({ isSmallScreen }) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const { businessImages } = useGetBusinessImages();
    const { editBusinessProfile } = useEditBusinessProfile();
    const { editBusinessCover } = useEditBusinessCover();
    const { mutateAsync: uploadFile, isLoading: uploadingFiles } =
        useUploadImages();
    const hiddenLogoInput = useRef<HTMLInputElement>(null);
    const handleSelectLogo = () => {
        hiddenLogoInput.current?.click();
    };
    async function onImageChange(
        e: ChangeEvent<HTMLInputElement>,
        target: 'logo' | 'cover'
    ) {
        if (e.target.files) {
            const res = (await uploadFile([...e.target.files])) as {
                results: TFile[];
            };
            if (res) {
                if (target === 'cover') {
                    await editBusinessCover(res.results[0].file);
                } else {
                    await editBusinessProfile(res.results[0].file);
                }
            }
        }
    }

    return (
        <>
            <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{ overflow: 'scroll', height: 'calc(100vh - 135px)' }}>
                <Grid item mt={4}>
                    <Body2 fontWeight={600} fontSize={20}>
                        {t('Logo & Branding')}
                    </Body2>
                </Grid>
                <Grid item mt={2}>
                    <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                        {t('Customize your client page with your logo, and cover image.')}
                    </Body2>
                </Grid>
                <Grid item>
                    <Grid
                        container
                        p={2}
                        sx={{
                            borderRadius: (theme) => theme.spacing(2.5),
                            border: (theme) => `2px solid ${theme.palette.grey[200]}`,
                            backgroundColor: (theme) => theme.palette.background.paper,
                            width: '550px',
                            [theme.breakpoints.down('sm')]: {
                                width: 'auto',
                            },
                        }}
                        direction='column'
                        mt={4}
                        mb={2}
                    >
                        <Grid container direction='column'>
                            <Grid item lg={8}>
                                <Grid item>
                                    <Body2 mb={4} fontSize={20} fontWeight={600}>
                                        {t('Logo & Cover Image')}
                                    </Body2>
                                </Grid>
                                <Grid item mb={2}>
                                    <Body2 fontSize={16} fontWeight={600}>
                                        {t('Logo')}
                                    </Body2>
                                </Grid>
                                <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
                                    {t(
                                        'This is a unique phone number assigned to your business and will be used for all automated messages as well as Two-Way Texting.'
                                    )}
                                </Body2>
                                <Grid
                                    item
                                    mt={4}
                                    sx={{ display: 'flex', justifyContent: 'row' }}
                                >
                                    <UploadFile
                                        sx={{
                                            p: 0,
                                            m: 0,
                                            mr: 1,
                                            cursor: 'pointer',
                                        }}
                                        onClick={handleSelectLogo}
                                    />
                                    <Body2
                                        onClick={handleSelectLogo}
                                        sx={{ color: '#5546A0', cursor: 'pointer' }}
                                    >
                                        {t('Upload logo')}
                                    </Body2>
                                    <input
                                        disabled={uploadingFiles}
                                        id='fileInput'
                                        style={{
                                            display: 'none',
                                        }}
                                        ref={hiddenLogoInput}
                                        type='file'
                                        onChange={(e) => onImageChange(e, 'logo')}
                                    />
                                </Grid>
                                <Grid container mt={2}>
                                    {businessImages?.profile && (
                                        <ImageFile
                                            item={businessImages.profile as TFile}
                                            disableDelete
                                        />
                                    )}
                                </Grid>
                                {/* <Grid item mb={2} mt={4}>
                  <Body2 fontSize={16} fontWeight={600}>
                    {t('Cover Image')}
                  </Body2>
                </Grid>
                <Grid item mt={1}>
                  <Body2
                    fontWeight={500}
                    fontSize={14}
                    sx={{ color: '#808080' }}
                  >
                    {t(
                      'This is a unique phone number assigned to your business and will be used for all automated messages as well as Two-Way Texting.'
                    )}
                  </Body2>
                </Grid>
                <Grid item>
                  <Grid
                    item
                    mt={4}
                    sx={{ display: 'flex', justifyContent: 'row' }}
                  >
                    <UploadFile
                      sx={{
                        p: 0,
                        m: 0,
                        mr: 1,
                        cursor: 'pointer',
                      }}
                      onClick={handleSelectCover}
                    />
                    <Body2
                      onClick={handleSelectCover}
                      sx={{ color: '#5546A0', cursor: 'pointer' }}
                    >
                      {t('Upload cover image')}
                    </Body2>
                    <input
                      disabled={uploadingFiles}
                      id='fileInput'
                      style={{
                        display: 'none',
                      }}
                      ref={hiddenCoverInput}
                      type='file'
                      onChange={(e) => onImageChange(e, 'cover')}
                    />
                  </Grid>
                  <Grid container mt={2}>
                    {businessImages?.cover && (
                      <ImageFile
                        item={businessImages.cover as TFile}
                        disableDelete
                      />
                    )}
                  </Grid>
                </Grid> */}
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </>
    );
};
